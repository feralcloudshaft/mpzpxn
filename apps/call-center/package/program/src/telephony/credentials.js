// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import {corePort} from "../../../host.js";
const port=corePort("src/telephony/credentials.js");
export const TELEPHONY_KEYS=port.TELEPHONY_KEYS;
export const getTelephonySecret=port.getTelephonySecret;
export const setTelephonySecret=port.setTelephonySecret;
