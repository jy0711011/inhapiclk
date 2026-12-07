import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://pbbvkhfxcmncxzajkgav.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_zNKELhLsYd-gbHuCD1Tylg_bw4ExiJ9';

export const isSupabaseConfigured =
  Boolean(SUPABASE_URL) &&
  Boolean(SUPABASE_ANON_KEY) &&
  !SUPABASE_URL.includes('YOUR_SUPABASE_URL') &&
  !SUPABASE_ANON_KEY.includes('YOUR_SUPABASE_ANON_KEY') &&
  SUPABASE_URL.startsWith('http');

let supabaseInstance: SupabaseClient | null = null;

try {
  if (isSupabaseConfigured) {
    supabaseInstance = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
      },
    });
  }
} catch {
  supabaseInstance = null;
}

export const supabase = supabaseInstance;

export function normalizeItcEmail(rawInput: string): string {
  const cleaned = rawInput.trim().toLowerCase();
  if (!cleaned) return '';
  if (cleaned.endsWith('@itc.ac.kr')) {
    return cleaned;
  }
  if (cleaned.includes('@')) {
    const localPart = cleaned.split('@')[0];
    return `${localPart}@itc.ac.kr`;
  }
  return `${cleaned}@itc.ac.kr`;
}

export interface OtpActionResult {
  ok: boolean;
  email: string;
  isMockFallback?: boolean;
  message: string;
}

function translateAuthError(errorMessage: string): string {
  const msg = errorMessage.toLowerCase();
  if (msg.includes('rate limit') || msg.includes('too many requests') || msg.includes('429') || msg.includes('security purposes')) {
    return '이메일 발송 한도를 초과했어요. 1분 뒤에 다시 시도하거나 우측 상단 건너뛰기(Skip)를 이용해 주세요.';
  }
  if (msg.includes('network') || msg.includes('failed to fetch') || msg.includes('fetch')) {
    return '네트워크 연결이 불안정해요. 와이파이 또는 데이터를 확인한 뒤 다시 시도해 주세요.';
  }
  if (msg.includes('expired') || msg.includes('invalid') || msg.includes('otp')) {
    return '인증번호가 올바르지 않거나 만료되었어요. 6자리 숫자를 다시 확인해 주세요.';
  }
  if (msg.includes('email') && msg.includes('not authorized')) {
    return '인하공전 학교 이메일(@itc.ac.kr) 형식을 확인한 뒤 다시 요청해 주세요.';
  }
  return `인증 처리 중 오류가 발생했어요. (${errorMessage})`;
}

export async function sendItcEmailOtp(rawInput: string): Promise<OtpActionResult> {
  const email = normalizeItcEmail(rawInput);
  if (!email || email === '@itc.ac.kr') {
    return {
      ok: false,
      email: '',
      message: '학번 또는 인하공전 웹메일 아이디를 입력해 주세요.',
    };
  }

  if (!supabase) {
    return {
      ok: true,
      email,
      isMockFallback: true,
      message: `데모 모드로 인증번호(123456)가 ${email} 앞으로 준비되었어요.`,
    };
  }

  try {
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: true,
      },
    });

    if (error) {
      return {
        ok: false,
        email,
        message: translateAuthError(error.message),
      };
    }

    return {
      ok: true,
      email,
      message: `${email}로 6자리 인증번호를 발송했어요. 메일함을 확인해 주세요.`,
    };
  } catch (err) {
    const text = err instanceof Error ? err.message : '네트워크 오류';
    return {
      ok: false,
      email,
      message: translateAuthError(text),
    };
  }
}

export async function verifyItcEmailOtp(rawInput: string, token: string): Promise<OtpActionResult> {
  const email = normalizeItcEmail(rawInput);
  const cleanToken = token.replace(/\D/g, '').slice(0, 6);

  if (cleanToken.length !== 6) {
    return {
      ok: false,
      email,
      message: '6자리 숫자 인증번호를 모두 입력해 주세요.',
    };
  }

  if (!supabase) {
    return {
      ok: true,
      email,
      isMockFallback: true,
      message: '데모 모드 재학생 인증이 완료되었어요.',
    };
  }

  try {
    const { data, error } = await supabase.auth.verifyOtp({
      email,
      token: cleanToken,
      type: 'email',
    });

    if (error) {
      return {
        ok: false,
        email,
        message: translateAuthError(error.message),
      };
    }

    if (data.session || data.user) {
      return {
        ok: true,
        email,
        message: '인하공전 재학생 인증이 완료되었어요!',
      };
    }

    return {
      ok: false,
      email,
      message: '인증 세션을 확인할 수 없어요. 인증번호를 다시 요청해 주세요.',
    };
  } catch (err) {
    const text = err instanceof Error ? err.message : '네트워크 오류';
    return {
      ok: false,
      email,
      message: translateAuthError(text),
    };
  }
}
