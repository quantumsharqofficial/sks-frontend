import axios from "axios";

const Axios = axios.create({
  // For Development
  // baseURL: "http://localhost:6778",
  baseURL: "https://skshospital.qsisphysio.com/api",
  // For Production
  //   baseURL: ""
});

export default Axios;
