import appIcon from "@/assets/brand/sunrich-app-icon-final.png.asset.json";
import whiteLogo from "@/assets/brand/sunrich-logo-white.png.asset.json";
import { markFirstScreen } from "@/lib/native";
import { AppLoader } from "@/components/AppLoader";
import { BottleLoader } from "@/components/BottleLoader";
import { Link, createFileRoute, redirect, useNavigate, useRouter } from "@tanstack/react-router";
import { writeGate } from "@/lib/gate-cache";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useRef, useState, type ClipboardEvent, type FormEvent, type KeyboardEvent } from "react";
import { useTranslation } from "react-i18next";
import { Check } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Logo } from "@/components/Logo";
import { OfflineBanner } from "@/components/OfflineBanner";
import en from "@/locales/en.json";
import { useLang } from "@/hooks/use-lang";
import { useOffline } from "@/hooks/use-offline";
import {
  sendOtp,
  verifyOtp,
  pinLogin,
  getMyDevice,
  welcomeName,
  pinInfo,
  type OtpResult,
  type PinLoginResult,
} from "@/lib/otp.functions";
import { getMyRegistration } from "@/lib/registration.functions";
import { useBrand } from "@/lib/brand";
import { getBrandPhotos, type BrandPhotos } from "@/lib/brand-photos.functions";
import { brandVisibility, cacheBrandPhotos, loginText, pickPhoto } from "@/lib/brand-photos";
import { useAppSettings } from "@/lib/app-settings";
import { cn } from "@/lib/utils";
import { getSalesInfo } from "@/lib/sales";
import { permittedAppAccount } from "@/lib/login-rules";
import {
  getDeviceId,
  getDeviceLabel,
  getLastMobile,
  setLastMobile,
  clearLastMobile,
  maskMobile,
  savedDeviceIds,
} from "@/lib/device";

export const LOGGED_OUT_FLAG = "sunrich.loggedOut";

export const Route = createFileRoute("/auth")({
  ssr: false,
  head: () => ({
    meta: [
      { title: en.auth.metaTitle },
      { name: "description", content: en.auth.metaDescription },
      { property: "og:title", content: en.auth.metaTitle },
      { property: "og:description", content: en.auth.metaDescription },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `https://user.sunrich.in${appIcon.url}` },
      { name: "twitter:image", content: `https://user.sunrich.in${appIcon.url}` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  beforeLoad: async () => {
    // While an OTP/PIN login is mid-flight (Set PIN screen pending) the session
    // already exists — don't bounce the user out of the flow they're in.
    if (sessionStorage.getItem(AUTH_FLOW_KEY)) return;
    // Local-only session read (no network) so Login/PIN renders instantly;
    // only a returning signed-in user pays for the registration lookup.
    const { data } = await supabase.auth.getSession();
    if (data.session?.user) {
      const sales = await getSalesInfo(data.session.user.id);
      if (sales.isSales) throw redirect({ to: sales.picked ? "/home" : "/stores" });
      const reg = await getMyRegistration();
      if (!reg.customerId || reg.status === "draft" || reg.status === "rejected") {
        throw redirect({ to: "/registration" });
      }
      throw redirect({ to: reg.status === "blocked" ? "/hold" : "/home" });
    }
  },
  component: Login,
  pendingComponent: AppLoader,
  pendingMs: 0,
});

const RESEND_SECONDS = 30;
/** Present while an OTP/PIN login is in progress; keeps the /auth beforeLoad redirect out of the flow. */
const AUTH_FLOW_KEY = "sunrich.authflow";

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("fill-current", className)} aria-hidden>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z" />
    </svg>
  );
}

type Step = "welcome" | "mobile" | "code" | "setpin";

/** Brand navy backdrop with slow waves and rising bubbles. */
function WaveBackdrop() {
  const bubbles = [
    { left: "8%", size: 10, delay: "0s", dur: "8s" },
    { left: "22%", size: 6, delay: "2.4s", dur: "9.5s" },
    { left: "40%", size: 12, delay: "1.1s", dur: "10s" },
    { left: "58%", size: 7, delay: "3.6s", dur: "8.5s" },
    { left: "74%", size: 9, delay: "0.6s", dur: "9s" },
    { left: "88%", size: 5, delay: "4.4s", dur: "11s" },
  ];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <svg
        className="absolute bottom-0 left-0 w-[200%] animate-wave-slow text-white/5"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        <path fill="currentColor" d="M0 70 Q 150 30 300 70 T 600 70 T 900 70 T 1200 70 V 120 H 0 Z" />
      </svg>
      <svg
        className="absolute bottom-0 left-0 w-[200%] animate-wave text-white/10"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        <path fill="currentColor" d="M0 88 Q 150 55 300 88 T 600 88 T 900 88 T 1200 88 V 120 H 0 Z" />
      </svg>
      {bubbles.map((b, i) => (
        <span
          key={i}
          className="absolute animate-bubble rounded-full bg-white/20"
          style={{
            left: b.left,
            bottom: "34%",
            width: b.size,
            height: b.size,
            animationDelay: b.delay,
            animationDuration: b.dur,
          }}
        />
      ))}
    </div>
  );
}

/** EN · हिं · मरा pill, top right of the navy backdrop. */
function WaterBox({
  index,
  length,
  value,
  onFill,
  onKey,
  onPaste,
  disabled,
  success,
  checking,
  registerRef,
  autoFocus,
  label,
  size = "md",
}: {
  index: number;
  length: number;
  value: string;
  onFill: (start: number, raw: string) => void;
  onKey: (i: number, e: KeyboardEvent<HTMLInputElement>) => void;
  onPaste: (i: number, e: ClipboardEvent<HTMLInputElement>) => void;
  disabled?: boolean | undefined;
  success?: boolean | undefined;
  checking?: boolean | undefined;
  registerRef: (el: HTMLInputElement | null) => void;
  autoFocus?: boolean | undefined;
  label: string;
  size?: "sm" | "md" | "lg";
}) {
  const filled = value.length > 0;
  const dims = size === "lg" ? "h-14 w-14 text-3xl" : "h-14 w-11 text-2xl";
  return (
    <div
      style={checking ? { animationDelay: `${index * 0.12}s` } : undefined}
      className={cn(
        "relative h-14 overflow-hidden rounded-xl border transition",
        size === "lg" ? "w-14" : "w-11",
        filled && !success && "animate-box-pop",
        checking && "animate-pin-wave",
        success ? "border-success" : filled ? "border-secondary" : "border-input",
        disabled && "opacity-60",
      )}
    >
      <div
        aria-hidden
        className={cn(
          "absolute inset-x-0 bottom-0 transition-[height] duration-200 ease-out",
          success ? "bg-success/20" : "bg-secondary/20",
        )}
        style={{ height: filled || checking || success ? "100%" : "0%" }}
      />
      <input
        ref={registerRef}
        type="text"
        inputMode="numeric"
        autoComplete={index === 0 ? "one-time-code" : "off"}
        maxLength={index === 0 ? length : 1}
        value={value}
        disabled={disabled}
        autoFocus={autoFocus}
        aria-label={`${label} ${index + 1}`}
        onChange={(e) => onFill(index, e.target.value)}
        onKeyDown={(e) => onKey(index, e)}
        onPaste={(e) => onPaste(index, e)}
        onFocus={(e) => e.target.select()}
        className={cn(
          "absolute inset-0 bg-transparent text-center font-bold outline-none",
          dims,
          success ? "text-success" : "text-primary",
        )}
      />
      {success && (
        <svg viewBox="0 0 24 24" className="absolute bottom-1 left-1/2 h-3 w-3 -translate-x-1/2 text-success" aria-hidden>
          <path d="M12 2C12 2 5 10.5 5 15a7 7 0 0 0 14 0C19 10.5 12 2 12 2Z" fill="currentColor" />
          <path d="m9.5 15 1.8 1.8 3.4-3.6" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
}

/** Four large PIN boxes with auto-advance, paste support and auto-submit. */
function PinBoxes({
  value,
  onChange,
  onComplete,
  disabled,
  shake,
  autoFocusFirst,
  label,
  checking,
  success,
}: {
  checking?: boolean;
  success?: boolean;
  value: string[];
  onChange: (v: string[]) => void;
  onComplete: (pin: string) => void;
  disabled?: boolean;
  shake?: boolean;
  autoFocusFirst?: boolean;
  label: string;
}) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  const fill = (start: number, raw: string) => {
    const next = [...value];
    const chars = raw.replace(/\D/g, "").slice(0, 4 - start).split("");
    chars.forEach((c, i) => (next[start + i] = c));
    if (!chars.length) next[start] = "";
    onChange(next);
    refs.current[Math.min(start + chars.length, 3)]?.focus();
    if (next.every(Boolean)) onComplete(next.join(""));
  };

  const onKey = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !value[i] && i > 0) {
      const next = [...value];
      next[i - 1] = "";
      onChange(next);
      refs.current[i - 1]?.focus();
    }
  };

  const onPaste = (i: number, e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    fill(i, e.clipboardData.getData("text"));
  };

  return (
    <div
      className={cn("flex justify-center gap-3", shake && "animate-shake")}
      role="group"
      aria-label={label}
    >
      {value.map((d, i) => (
        <WaterBox
          key={i}
          index={i}
          length={4}
          value={d}
          onFill={fill}
          onKey={onKey}
          onPaste={onPaste}
          disabled={disabled}
          success={success}
          checking={checking}
          registerRef={(el) => {
            refs.current[i] = el;
          }}
          autoFocus={autoFocusFirst && i === 0}
          label={label}
          size="lg"
        />
      ))}
    </div>
  );
}

/** Thin progress line for the current login step. */
function ProgressLine({ step }: { step: Step }) {
  const pct = step === "welcome" ? 0 : step === "mobile" ? 0.25 : step === "code" ? 0.6 : 1;
  return (
    <div className="mx-auto mb-5 h-1 w-24 overflow-hidden rounded-full bg-muted" aria-hidden>
      <div className="h-full rounded-full bg-secondary transition-all duration-300" style={{ width: `${pct * 100}%` }} />
    </div>
  );
}

/** Small ring that empties while the resend timer runs. */
function ResendRing({ remaining, total }: { remaining: number; total: number }) {
  const r = 8;
  const c = 2 * Math.PI * r;
  const left = Math.max(remaining, 0) / total;
  return (
    <span className="relative inline-flex h-5 w-5 items-center justify-center" aria-hidden>
      <svg viewBox="0 0 20 20" className="h-5 w-5 -rotate-90">
        <circle cx="10" cy="10" r={r} fill="none" stroke="currentColor" strokeWidth="2" className="text-muted" />
        <circle
          cx="10"
          cy="10"
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="text-secondary transition-[stroke-dashoffset] duration-1000 ease-linear"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - left)}
        />
      </svg>
    </span>
  );
}

function Login() {
  useEffect(() => markFirstScreen(), []);
  const { t } = useTranslation();
  const { lang } = useLang();
  const navigate = useNavigate();
  // Login photo from Command Center (cached from the last settings read; works signed out).
  const appSettings = useAppSettings();
  const brandPhotos = useServerFn(getBrandPhotos);
  const [loginImage, setLoginImage] = useState<string | null>(null);
  const [photos, setPhotos] = useState<BrandPhotos | null>(null);
  const brand = useBrand(lang, photos?.logo);
  const [texts, setTexts] = useState<BrandPhotos["texts"] | null>(null);
  const [visibility, setVisibility] = useState(brandVisibility);
  useEffect(() => {
    try {
      const flags = localStorage.getItem("sunrich.brandVisibility");
      setVisibility(photos?.visibility ?? (flags ? JSON.parse(flags) : brandVisibility()));
      const raw = photos ? null : localStorage.getItem("sunrich.loginTexts");
      setTexts(photos ? (photos.texts ?? null) : raw ? (JSON.parse(raw) as BrandPhotos["texts"]) : null);
    } catch {
      /* storage unavailable */
    }
  }, [photos]);
  useEffect(() => {
    let cached: string | null = null;
    try {
      cached = localStorage.getItem("sunrich.loginImg");
    } catch {
      /* storage unavailable */
    }
    setLoginImage(appSettings?.loginImageUrl ?? pickPhoto(photos?.login, photos?.hero) ?? cached);
  }, [appSettings?.loginImageUrl, photos]);
  useEffect(() => {
    // Public read (works before sign-in); cached so the next open paints instantly.
    void brandPhotos()
      .then((p) => {
        cacheBrandPhotos(p);
        setPhotos(p);
      })
      .catch(() => undefined);
  }, [brandPhotos]);
  const send = useServerFn(sendOtp);
  const verify = useServerFn(verifyOtp);
  const pinCheck = useServerFn(pinLogin);
  const deviceStatus = useServerFn(getMyDevice);
  const myCustomer = useServerFn(getMyRegistration);
  const router = useRouter();
  // Download the Home screen's code while the customer types, not after login.
  useEffect(() => {
    const id = setTimeout(() => {
      for (const path of ["/_authenticated", "/_authenticated/home"] as const) {
        const r = router.routesById[path];
        if (r) void router.loadRouteChunk(r)?.catch(() => undefined);
      }
    }, 300);
    return () => clearTimeout(id);
  }, [router]);
  const nameLookup = useServerFn(welcomeName);
  const pinStatus = useServerFn(pinInfo);
  const offline = useOffline();

  const [step, setStep] = useState<Step>("mobile");
  const [deviceId, setDeviceId] = useState("");
  const [lastMobile, setLastMobileState] = useState<string | null>(null);
  const [firstName, setFirstName] = useState<string | null>(null);
  const [mobile, setMobile] = useState("");
  const [digits, setDigits] = useState<string[]>(Array(6).fill(""));
  const [pin, setPin] = useState<string[]>(Array(4).fill(""));
  const [confirm, setConfirm] = useState<string[]>(Array(4).fill(""));
  const [pinPhase, setPinPhase] = useState<"enter" | "confirm">("enter");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const submitting = useRef(false);
  const pendingToken = useRef<{ ok: true; tokenHash?: string; trusted?: boolean } | null>(null);
  const [retryCode, setRetryCode] = useState<string | null>(null);
  const [countdown, setCountdown] = useState(0);
  const [shaking, setShaking] = useState(false);
  const [forcePin, setForcePin] = useState(false);
  const [pinOk, setPinOk] = useState(false);
  const [otpOk, setOtpOk] = useState(false);
  const [clipCode, setClipCode] = useState<string | null>(null);
  const boxes = useRef<(HTMLInputElement | null)[]>([]);

  const valid = /^[6-9]\d{9}$/.test(mobile);

  useEffect(() => {
    const id = getDeviceId();
    setDeviceId(id);
    console.info("[sunrich] device id", id);
    const saved = getLastMobile();
    if (saved) {
      setLastMobileState(saved);
      setStep("welcome");
    }
  }, []);

  // "Welcome back, <name>" — only when this device is already trusted.
  useEffect(() => {
    if (step !== "welcome" || !lastMobile || !deviceId || firstName !== null) return;
    let alive = true;
    nameLookup({ data: { mobile: lastMobile, deviceId } })
      .then((r) => {
        if (alive) setFirstName(r.name);
      })
      .catch(() => {
        if (alive) setFirstName(null);
      });
    return () => {
      alive = false;
    };
  }, [step, lastMobile, deviceId, firstName, nameLookup]);

  // Offer to fill a 6-digit code copied from the WhatsApp message.
  useEffect(() => {
    if (step !== "code") {
      setClipCode(null);
      return;
    }
    const check = async () => {
      try {
        const text = await navigator.clipboard.readText();
        const m = text.replace(/\D/g, "").match(/\d{6}/);
        setClipCode(m ? m[0] : null);
      } catch {
        setClipCode(null); // clipboard not readable (permission denied)
      }
    };
    void check();
    window.addEventListener("focus", check);
    document.addEventListener("visibilitychange", check);
    return () => {
      window.removeEventListener("focus", check);
      document.removeEventListener("visibilitychange", check);
    };
  }, [step]);

  useEffect(() => {
    if (sessionStorage.getItem(LOGGED_OUT_FLAG)) {
      sessionStorage.removeItem(LOGGED_OUT_FLAG);
      setNotice(t("auth.loggedOut"));
    }
  }, [t]);

  useEffect(() => {
    if (countdown <= 0) return;
    const id = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(id);
  }, [countdown]);

  const shake = () => {
    setShaking(true);
    setTimeout(() => setShaking(false), 500);
  };

  const errText = (r: Extract<OtpResult, { ok: false }>) =>
    t(`auth.errors.${r.code}`, { seconds: r.seconds, left: r.left, defaultValue: t("auth.errors.generic") });

  /** Home when registration is done, registration placeholder when it isn't. */
  const routeAfterLogin = async () => {
    const { data: sess } = await supabase.auth.getSession();
    const uid = sess.session?.user.id;
    if (!uid) return;
    const sales = await getSalesInfo(uid, true);
    const { data: profile, error: profileError } = await supabase.from("user_profiles").select("user_type").eq("id", uid).maybeSingle();
    if (profileError) throw profileError;
    if (!permittedAppAccount(profile?.user_type, sales.isSales)) {
      await supabase.auth.signOut();
      sessionStorage.removeItem(AUTH_FLOW_KEY);
      setError(t("loginAccess.refused"));
      return;
    }
    sessionStorage.removeItem(AUTH_FLOW_KEY);
    if (sales.isSales) {
      await navigate({ to: sales.picked ? "/home" : "/stores", replace: true });
      return;
    }
    const reg = await myCustomer();
    if (uid) writeGate(uid, reg);
    if (!reg.customerId || reg.status === "draft" || reg.status === "rejected") {
      await navigate({ to: "/registration" });
      return;
    }
    await navigate({ to: reg.status === "blocked" ? "/hold" : "/home" });
  };

  const requestOtp = async () => {
    setError(null);
    setNotice(null);
    if (offline) {
      setError(t("offline.hint"));
      return;
    }
    setBusy(true);
    try {
      // Registered number with a PIN: straight to the PIN step on any device.
      if (!forcePin && step === "mobile") {
        const info = await pinStatus({ data: { mobile } }).catch(() => null);
        if (info?.hasPin && !info.lockMinutes) {
          setLastMobile(mobile);
          setLastMobileState(mobile);
          setFirstName(null);
          setPin(Array(4).fill(""));
          setStep("welcome");
          return;
        }
        if (info?.lockMinutes) setNotice(t("auth.pin.locked", { minutes: info.lockMinutes }));
      }
      const r = await send({ data: { mobile } });
      if (!r.ok) {
        setError(errText(r));
        if (r.code === "wait" && r.seconds && step === "code") setCountdown(r.seconds);
        return;
      }
      if (r.use_pin) {
        // Demo reviewer number: PIN works on any device, no OTP is sent.
        setLastMobile(mobile);
        setLastMobileState(mobile);
        setPin(Array(4).fill(""));
        setForcePin(false);
        setStep("welcome");
        return;
      }
      setDigits(Array(6).fill(""));
      toast.success(t("auth.otpSentToast", { mobile: `+91 ••••• ${mobile.slice(-4)}` }));
      setStep("code");
      setCountdown(RESEND_SECONDS);
      setTimeout(() => boxes.current[0]?.focus(), 50);
    } catch {
      setError(t("auth.errors.generic"));
    } finally {
      setBusy(false);
    }
  };

  const goSetPin = () => {
    setPin(Array(4).fill(""));
    setConfirm(Array(4).fill(""));
    setPinPhase("enter");
    setStep("setpin");
  };

  const afterOtpSession = async (serverTrusted: boolean | undefined) => {
    // The session row must exist before Set PIN: set_my_pin validates it.
    const { error: rlErr } = await supabase.rpc("record_login", {
      p_user_agent: navigator.userAgent.slice(0, 500),
      p_login_method: "otp_whatsapp",
    });
    if (rlErr) {
      setError(rlErr.message);
      return;
    }
    const { data: current } = await supabase.auth.getSession();
    if (current.session) {
      const { data: profile } = await supabase.from("user_profiles").select("user_type").eq("id", current.session.user.id).maybeSingle();
      if (profile?.user_type === "staff" && !(await getSalesInfo(current.session.user.id, true)).isSales) return routeAfterLogin();
    }
    if (setLastMobile(mobile)) setLastMobileState(mobile);
    if (forcePin) return goSetPin();
    let trusted = serverTrusted;
    if (trusted === undefined) {
      try {
        trusted = (await deviceStatus({ data: { deviceId } })).trusted;
      } catch {
        trusted = false; // play safe and ask for the PIN now
      }
    }
    if (!trusted) return goSetPin();
    await routeAfterLogin();
  };

  const submitCode = async (code: string) => {
    if (busy || submitting.current) return;
    submitting.current = true;
    setError(null);
    setBusy(true);
    try {
      const r = pendingToken.current ?? (await verify({ data: { mobile, code, deviceId } }));
      if (!r.ok || !r.tokenHash) {
        setError(r.ok ? t("auth.errors.generic") : errText(r));
        setDigits(Array(6).fill(""));
        boxes.current[0]?.focus();
        return;
      }
      sessionStorage.setItem(AUTH_FLOW_KEY, "1");
      const { error: vErr } = await supabase.auth.verifyOtp({ token_hash: r.tokenHash, type: "magiclink" });
      if (vErr) {
        console.error("session exchange failed", vErr.message);
        pendingToken.current = r;
        setRetryCode(code);
        setError(t("auth.errors.loginFailed"));
        return;
      }
      pendingToken.current = null;
      setRetryCode(null);
      setOtpOk(true);
      await new Promise((res) => setTimeout(res, 500));
      await afterOtpSession(r.trusted);
    } catch {
      setError(t("auth.errors.generic"));
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  };

  const fill = (start: number, value: string) => {
    const next = [...digits];
    const chars = value.replace(/\D/g, "").slice(0, 6 - start).split("");
    chars.forEach((c, i) => (next[start + i] = c));
    if (!chars.length) next[start] = "";
    setDigits(next);
    const focusAt = Math.min(start + chars.length, 5);
    boxes.current[focusAt]?.focus();
    const code = next.join("");
    if (code.length === 6 && next.every(Boolean)) void submitCode(code);
  };

  const onKey = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[i] && i > 0) {
      const next = [...digits];
      next[i - 1] = "";
      setDigits(next);
      boxes.current[i - 1]?.focus();
    }
  };

  const onPaste = (i: number, e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    fill(i, e.clipboardData.getData("text"));
  };

  const onMobileSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (valid && !busy) void requestOtp();
  };

  const submitPinLogin = async (pinValue: string) => {
    const m = lastMobile;
    if (!m || !deviceId || busy) return;
    if (offline) {
      setError(t("offline.hint"));
      return;
    }
    setError(null);
    setBusy(true);
    try {
      const r: PinLoginResult = await pinCheck({ data: { mobile: m, deviceId, pin: pinValue } });
      if (!r.ok) {
        if (r.status === "wrong_pin") {
          setError(t("auth.pin.wrongTries", { n: r.triesLeft ?? 0 }));
          shake();
        } else if (r.status === "not_registered") {
          clearLastMobile();
          setLastMobileState(null);
          setMobile("");
          setForcePin(false);
          setStep("mobile");
        } else if (r.status === "locked_use_otp") {
          setNotice(t("auth.pin.locked", { minutes: r.lockMinutes ?? 15 }));
          setMobile(m);
          setForcePin(true);
          setStep("mobile");
        } else if (r.status === "device_not_trusted") {
          console.warn("[sunrich] device_not_trusted", { sent: deviceId, saved: savedDeviceIds() });
          setNotice(t(r.deviceRevoked ? "auth.pin.deviceRemoved" : "auth.pin.deviceNotRecognised"));
          setMobile(m);
          setForcePin(false);
          setStep("mobile");
        } else {
          setNotice(t("auth.pin.useOtp"));
          setMobile(m);
          setForcePin(r.status === "pin_not_set");
          setStep("mobile");
        }
        return;
      }
      sessionStorage.setItem(AUTH_FLOW_KEY, "1");
      const { error: vErr } = await supabase.auth.verifyOtp({ token_hash: r.tokenHash, type: "magiclink" });
      if (vErr) {
        setError(t("auth.errors.generic"));
        return;
      }
      // Sales and registration RPCs require record_login to finish first.
      const { error: rlErr } = await supabase.rpc("record_login", {
          p_user_agent: navigator.userAgent.slice(0, 500),
          p_login_method: "pin",
        });
      if (rlErr) {
        setError(rlErr.message);
        return;
      }
      setLastMobile(m);
      setPinOk(true);
      await new Promise((res) => setTimeout(res, 150));
      await routeAfterLogin();
    } catch {
      setError(t("auth.errors.generic"));
    } finally {
      setBusy(false);
    }
  };

  const onPinEntered = (entered: string) => {
    setPin(entered.split(""));
    setPinPhase("confirm");
  };

  const submitSetPin = async (confirmed: string) => {
    const entered = pin.join("");
    if (!confirmed) return;
    if (entered !== confirmed) {
      setError(t("auth.pin.mismatch"));
      shake();
      setConfirm(Array(4).fill(""));
      return;
    }
    if (!deviceId || busy) return;
    setError(null);
    setBusy(true);
    try {
      const { error: pErr } = await supabase.rpc("set_my_pin", {
        p_pin: confirmed,
        p_device_id: deviceId,
        p_device_label: getDeviceLabel(),
      });
      if (pErr) {
        setError(pErr.message);
        shake();
        setPin(Array(4).fill(""));
        setConfirm(Array(4).fill(""));
        setPinPhase("enter");
        return;
      }
      // Read back the trusted device row: only continue when it exists.
      const { data: me } = await supabase.auth.getUser();
      const { data: dev } = await supabase
        .from("user_devices")
        .select("id")
        .eq("user_id", me.user?.id ?? "")
        .eq("device_id", deviceId)
        .is("revoked_at", null)
        .maybeSingle();
      if (!dev) {
        setError(t("auth.pin.notSaved"));
        shake();
        setPin(Array(4).fill(""));
        setConfirm(Array(4).fill(""));
        setPinPhase("enter");
        return;
      }
      setForcePin(false);
      await routeAfterLogin();
    } catch {
      setError(t("auth.errors.generic"));
    } finally {
      setBusy(false);
    }
  };

  const fmtMobile = (raw: string) => {
    const a = raw.slice(0, 5);
    const b = raw.slice(5);
    return b ? `${a} ${b}` : a;
  };
  const pretty = `+91 ${mobile.slice(0, 5)} ${mobile.slice(5)}`;
  const font = lang === "en" ? "" : "font-deva";

  return (
    <main className={cn("fixed inset-x-0 top-0 flex h-[var(--app-h,100dvh)] flex-col overflow-hidden bg-card", font)}>
      {!loginImage && <WaveBackdrop />}

      <div className="absolute inset-x-0 top-0 z-20 flex items-start justify-between px-4 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <OfflineBanner />
      </div>

      {/* Edge-to-edge photo fills the space above the content-sized form. */}
      <div className="auth-brand relative z-10 overflow-hidden bg-primary">
        {loginImage && (
          <img
            src={loginImage}
            alt=""
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
            onError={() => setLoginImage(null)}
          />
        )}
        {loginImage ? (
          <div aria-hidden className="absolute inset-0 bg-foreground/35" />
        ) : (
          <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-primary to-primary/80" />
        )}
        <div className="absolute inset-x-0 top-[calc(env(safe-area-inset-top)+2.5rem)] flex flex-col items-center text-primary-foreground drop-shadow">
          {visibility.loginShowLogo !== false && (
            <img src={brand.logoDark} alt="Sunrich" className="h-auto w-[180px] max-w-[calc(100%-40px)] brightness-0 invert" onError={(e) => { if (!e.currentTarget.src.endsWith(whiteLogo.url)) e.currentTarget.src = whiteLogo.url; }} />
          )}
          {visibility.loginShowTagline !== false && loginText(texts, "login_tagline", lang) && (
            <p className="mt-1.5 font-deva text-[15px] font-semibold">{loginText(texts, "login_tagline", lang)}</p>
          )}
        </div>
      </div>

      {/* White card slides up over the photo with the login steps */}
      <section
        data-kb-bar
        className="auth-login-card relative z-10 -mt-7 rounded-t-[28px] bg-card px-6 pt-1 shadow-card"
        aria-label={t("auth.title")}
      >
        <ProgressLine step={step} />
        <div key={step} className="animate-in fade-in slide-in-from-bottom-3 duration-300">
          {step === "welcome" && lastMobile && (
            <div className="flex flex-col gap-3 py-1">
              <div>
                <h1 className="text-center text-xl font-bold text-primary">
                  {loginText(texts, "pin_title", lang) ??
                    (firstName ? t("auth.pin.welcomeTitle", { name: firstName }) : t("auth.pin.welcomeTitlePlain"))}
                </h1>
                <p className="mt-2 text-center text-sm text-muted-foreground">{maskMobile(lastMobile)}</p>
              </div>
              {notice && (
                <p role="status" className="rounded-xl bg-secondary/10 px-4 py-3 text-center text-sm font-medium text-primary">
                  {notice}
                </p>
              )}
              <PinBoxes
                value={pin}
                onChange={setPin}
                onComplete={(p) => void submitPinLogin(p)}
                disabled={busy || pinOk}
                shake={shaking}
                checking={busy && !pinOk}
                success={pinOk}
                label={t("auth.pin.group")}
              />
              {pinOk && (
                <p className="flex items-center justify-center gap-2 text-sm font-semibold text-success" role="status">
                  <Check className="h-5 w-5" /> {t("auth.pin.success")}
                </p>
              )}
              {busy && !pinOk && (
                <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <BottleLoader className="h-6 w-6 text-secondary" /> {t("auth.pin.checking")}
                </p>
              )}
              {error && <p role="alert" className="text-center text-sm font-medium text-destructive">{error}</p>}
              <div className="flex flex-col items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setNotice(null);
                    setError(null);
                    setMobile(lastMobile);
                    setForcePin(true);
                    setStep("mobile");
                  }}
                  className="min-h-11 rounded-lg px-3 text-sm font-medium text-secondary underline underline-offset-4"
                >
                  {t("auth.pin.forgotPin")}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    clearLastMobile();
                    setLastMobileState(null);
                    setMobile("");
                    setForcePin(false);
                    setNotice(null);
                    setError(null);
                    setStep("mobile");
                  }}
                  className="min-h-11 rounded-lg px-3 text-sm font-medium text-muted-foreground underline underline-offset-4"
                >
                  {t("auth.pin.differentNumber")}
                </button>
              </div>
            </div>
          )}

          {step === "mobile" && (
            <form onSubmit={onMobileSubmit} className="flex flex-col gap-3 py-1" noValidate>
              <div>
                <h1 className="text-center text-xl font-bold text-primary">{loginText(texts, "login_title", lang) ?? t("auth.title")}</h1>
                <p className="mt-1 text-center text-sm text-muted-foreground">{loginText(texts, "login_subtitle", lang) ?? t("auth.subtitle")}</p>
              </div>
              {notice && (
                <p role="status" className="rounded-xl bg-secondary/10 px-4 py-3 text-center text-sm font-medium text-primary">
                  {notice}
                </p>
              )}
              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-foreground">{t("auth.mobileLabel")}</span>
                <div className="flex min-h-14 items-center rounded-lg border border-input bg-background transition focus-within:border-secondary focus-within:ring-2 focus-within:ring-secondary/25">
                  <span className="border-r border-border px-4 text-base font-semibold text-foreground">+91</span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    maxLength={11}
                    value={fmtMobile(mobile)}
                    onChange={(e) => {
                      setMobile(e.target.value.replace(/\D/g, "").slice(0, 10));
                      setError(null);
                    }}
                    placeholder="98765 43210"
                    aria-invalid={!!error}
                    className="h-14 min-w-0 flex-1 bg-transparent px-4 text-lg tracking-wider text-foreground outline-none"
                  />
                </div>
              </label>
              {error && <p role="alert" className="text-sm font-medium text-destructive">{error}</p>}
              <button
                type="submit"
                disabled={!valid || busy || offline}
                title={offline ? t("offline.hint") : undefined}
                className="flex h-[52px] w-full items-center justify-center gap-2 rounded-lg bg-primary text-lg font-semibold text-primary-foreground shadow-card transition active:scale-[0.98] disabled:opacity-50"
              >
                {busy ? <BottleLoader className="h-6 w-6 text-primary-foreground" /> : <WhatsAppIcon className="h-5 w-5" />}
                {busy ? t("auth.sending") : t("auth.getOtp")}
              </button>
              <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                <span aria-hidden>🔒</span> {t("auth.secureNote")}
              </p>
              <p className="whitespace-nowrap text-center text-[clamp(9.5px,2.85vw,12px)] leading-5 tracking-[-0.01em] text-muted-foreground">
                {t("legal.agreePre")}{" "}
                <Link to="/terms" className="font-medium text-primary underline underline-offset-2">{t("legal.terms")}</Link>{" "}
                {t("legal.agreeAnd")}{" "}
                <Link to="/privacy" className="font-medium text-primary underline underline-offset-2">{t("legal.privacy")}</Link>
              </p>
            </form>
          )}

          {step === "code" && (
            <div className="flex flex-col gap-3 py-1">
              <div>
                <h1 className="text-center text-xl font-bold text-primary">{loginText(texts, "otp_title", lang) ?? t("auth.codeTitle")}</h1>
                <p className="mt-2 text-center text-sm text-muted-foreground">
                  {loginText(texts, "otp_subtitle", lang) ? `${loginText(texts, "otp_subtitle", lang)} ${pretty}` : t("auth.codeSent", { mobile: pretty })}
                </p>
              </div>
              {clipCode && !busy && !otpOk && (
                <button
                  type="button"
                  onClick={() => fill(0, clipCode)}
                  className="flex items-center justify-center gap-2 rounded-lg bg-secondary/10 px-4 py-2.5 text-sm font-semibold text-primary transition active:scale-[0.98]"
                >
                  <WhatsAppIcon className="h-4 w-4 text-secondary" />
                  {t("auth.clipboardFill", { code: clipCode })}
                </button>
              )}
              <div className="flex justify-center gap-2" role="group" aria-label={t("auth.codeTitle")}>
                {digits.map((d, i) => (
                  <WaterBox
                    key={i}
                    index={i}
                    length={6}
                    value={d}
                    onFill={fill}
                    onKey={onKey}
                    onPaste={onPaste}
                    disabled={busy || otpOk}
                    success={otpOk}
                    registerRef={(el) => {
                      boxes.current[i] = el;
                    }}
                    label={t("auth.digit", { n: i + 1 })}
                  />
                ))}
              </div>
              {retryCode && !busy && !otpOk && (
                <button
                  type="button"
                  onClick={() => void submitCode(retryCode)}
                  className="min-h-11 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground active:scale-[0.98]"
                >
                  {t("auth.retry")}
                </button>
              )}
              {busy && !otpOk && (
                <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <BottleLoader className="h-6 w-6 text-secondary" /> {t("auth.verifying")}
                </p>
              )}
              {error && <p role="alert" className="text-center text-sm font-medium text-destructive">{error}</p>}
              <button
                type="button"
                disabled={countdown > 0 || busy || offline || otpOk}
                onClick={() => void requestOtp()}
                className="mx-auto flex min-h-11 items-center gap-2 rounded-lg px-3 text-base font-semibold text-secondary disabled:text-muted-foreground"
              >
                {countdown > 0 && <ResendRing remaining={countdown} total={RESEND_SECONDS} />}
                {countdown > 0 ? t("auth.resendIn", { seconds: countdown }) : t("auth.resend")}
              </button>
              <button
                type="button"
                onClick={() => {
                  setStep("mobile");
                  setError(null);
                  setDigits(Array(6).fill(""));
                }}
                className="mx-auto min-h-11 rounded-lg px-3 text-sm font-medium text-muted-foreground underline underline-offset-4"
              >
                {t("auth.changeNumber")}
              </button>
            </div>
          )}

          {step === "setpin" && (
            <div className="flex flex-col gap-3 py-1">
              <div>
                <h1 className="text-center text-xl font-bold text-primary">
                  {pinPhase === "enter" ? t("auth.pin.setPinTitle") : t("auth.pin.confirmTitle")}
                </h1>
                <p className="mt-2 text-center text-sm text-muted-foreground">
                  {pinPhase === "enter" ? t("auth.pin.setPinSubtitle") : t("auth.pin.confirmSubtitle")}
                </p>
              </div>
              {pinPhase === "enter" ? (
                <div className="flex flex-col gap-3">
                  <p className="text-center text-sm font-medium text-foreground">{t("auth.pin.enterRow")}</p>
                  <PinBoxes
                    value={pin}
                    onChange={setPin}
                    onComplete={onPinEntered}
                    disabled={busy}
                    shake={shaking}
                    label={t("auth.pin.group")}
                  />
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  <p className="text-center text-sm font-medium text-foreground">{t("auth.pin.enterRow")}</p>
                  <PinBoxes
                    value={pin}
                    onChange={() => {}}
                    onComplete={() => {}}
                    disabled
                    label={t("auth.pin.group")}
                  />
                  <p className="mt-4 text-center text-sm font-medium text-foreground">{t("auth.pin.confirmRow")}</p>
                  <PinBoxes
                    value={confirm}
                    onChange={setConfirm}
                    onComplete={(c) => void submitSetPin(c)}
                    disabled={busy}
                    shake={shaking}
                    autoFocusFirst
                    label={t("auth.pin.group")}
                  />
                </div>
              )}
              {busy && (
                <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <BottleLoader className="h-6 w-6 text-secondary" /> {t("auth.pin.setting")}
                </p>
              )}
              {error && <p role="alert" className="text-center text-sm font-medium text-destructive">{error}</p>}
              {pinPhase === "confirm" && !busy && (
                <button
                  type="button"
                  onClick={() => {
                    setPinPhase("enter");
                    setConfirm(Array(4).fill(""));
                    setError(null);
                  }}
                  className="mx-auto min-h-11 rounded-lg px-3 text-sm font-medium text-muted-foreground underline underline-offset-4"
                >
                  {t("auth.pin.reenter")}
                </button>
              )}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
