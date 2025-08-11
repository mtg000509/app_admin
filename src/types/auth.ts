// 登录表单
interface LoginForm {
  name: string;
  pwd: string;
}

// token 信息
interface TokenInfo {
  token: string | null;
  token_expire_time: string | null;
}

// 用户信息
interface UserInfo {
  name: string;
  pwd: string;
}

// license 信息
interface LicenseInfo {
  license: {
    expire: string;
    feature: Array<string>;
    item: {
      api: object;
      monitor: object;
    };
    points: number;
  };
  used: {
    list: {
      api: object;
      monitor: object;
    };
    point: number;
  };
}

export type { LoginForm, TokenInfo, UserInfo, LicenseInfo };
