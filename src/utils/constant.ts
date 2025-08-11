// 正则表达式
const REG_EXP = {
  password: /^[A-Za-z0-9_]{6,18}$/,
  httpUrl: /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/,
};

export { REG_EXP };
