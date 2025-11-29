import axios from "axios";

const SYSTEM1_URL = "http://localhost:8081/api";
const SYSTEM2_URL = "http://localhost:8082/api";

const api = axios.create({
  baseURL: SYSTEM1_URL,
});

export const transactionService = {
  processTransaction: (
    cardNumber: string,
    pin: string,
    amount: number,
    type: "withdraw" | "topup"
  ) => {
    return api.post("/transaction", {
      cardNumber,
      pin,
      amount,
      type,
    });
  },

  getCard: (cardNumber: string) => {
    return axios.get(`${SYSTEM2_URL}/card/${cardNumber}`);
  },

  getCardTransactions: (cardNumber: string) => {
    return axios.get(`${SYSTEM2_URL}/transactions/${cardNumber}`);
  },

  getAllTransactions: () => {
    return axios.get(`${SYSTEM2_URL}/transactions`);
  },
};
