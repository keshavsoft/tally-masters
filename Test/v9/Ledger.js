import { Ledger } from "../../src/index.js";

Ledger().then(data => {
    console.log("Ledger : ", data.length, data[0]);
});