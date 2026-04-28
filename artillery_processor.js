module.exports = {
  generatePayload,
  setAuthHeader,
  logFailure,
};

function generatePayload(userContext, events, done) {
  const caNumbers = [
    "113132D012009711",
    "113132D012030710",
    "113132D012002467",
    "113132D012041368",
  ];

  const scNo = caNumbers[Math.floor(Math.random() * caNumbers.length)];

  userContext.vars.payload = {
    selectedvalue: "Equals",
    accNo: "",
    scNo,
    pole: "",
    Totpolenum_ids: "",
    off: "1000-12",
    office_id: "",
    consName: "",
    phoneNo: "",
    DoorNo: "",
    polenum: "",
    poleleng: "",
    meterNo: "",
  };

  return done();
}

function setAuthHeader(requestParams, context, ee, next) {
  const rawToken = process.env.MPOWER_TOKEN || "";
  const cleaned = rawToken
    .replace(/^\s*Bearer\s+/i, "")
    .replace(/[\r\n\t]/g, "")
    .trim();

  if (!cleaned) {
    return next(new Error("MPOWER_TOKEN is empty. Set it before running the test."));
  }

  requestParams.headers = requestParams.headers || {};
  requestParams.headers.Authorization = `Bearer ${cleaned}`;
  return next();
}

function logFailure(requestParams, response, context, ee, next) {
  const statusCode = response && response.statusCode;
  if (statusCode >= 400) {
    const payload = context && context.vars ? context.vars.payload : undefined;
    const safePayload = payload ? JSON.stringify(payload) : "{}";
    const bodyText = response && response.body ? String(response.body) : "<empty body>";

    // Keep logs concise but useful for backend debugging.
    console.log("[DEBUG][GetConsData] Request payload:", safePayload);
    console.log(`[DEBUG][GetConsData] HTTP ${statusCode} response body: ${bodyText}`);
  }
  return next();
}
