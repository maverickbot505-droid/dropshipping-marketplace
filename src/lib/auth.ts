  const payload = { email, role }`r`n  return new SignJWT(payload)`r`n    .setProtectedHeader({ alg: "HS256" })`r`n    .setExpirationTime("24h")`r`n    .sign(JWT_SECRET)`r`n}
