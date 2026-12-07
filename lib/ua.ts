// Command-line HTTP clients get text instead of HTML.
export const CLI_UA = /^(curl|wget|httpie|xh|fetch|libfetch|powershell)\b/i

export const isCli = (ua: string | null) => CLI_UA.test(ua ?? '')
