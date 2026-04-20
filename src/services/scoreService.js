  import API from "./api";
  
  export const getScores = (email) =>
    API.get(`/scores/${email}`);
  
  export const addScore = (data) =>
    API.post("/scores", data);
  
  export const deleteScore = (id) =>
    API.delete(`/scores/${id}`);