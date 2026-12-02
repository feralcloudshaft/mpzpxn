// free signals: https://194-242-56-10.sslip.io/m/gh
import {corePort} from "../../../host.js";
const port=corePort("src/services/safe-error-log.js");
export const safeConsole=port.safeConsole;
