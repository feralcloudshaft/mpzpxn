// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import {corePort} from "../../../../host.js";
const port=corePort("src/db/pg/dialect.js");
export const nowText=port.nowText;
export const secondsSinceText=port.secondsSinceText;
