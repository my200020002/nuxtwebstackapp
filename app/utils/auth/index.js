// import jsrsasign from 'jsrsasign'
// const TOKEN_KEY = 'token';
// let publicKEY = "-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAh3kbkiMC+rLEKM7S12kr\nFAHNVzxB0ENAv1lLqLLAjVPu+p75tVySrKDFVYxAQA6ovoiBQCPMilAum08IqVbP\nlqF5QHpMU6igOau5oaVkiU1IaIY8tpfQlXhdDTFHymbOA6AwgGSeymnNd3tzbhe8\nKaziGftUrIZ60DmhknrTxlhKAOCUSERkPccalvqiuy0vfLZvi0ohQYSleHr8i6WB\ne/yRLueO7K1YwndhFnzEhAheqwKUhI4xefNY3cdwKFxGlkQMUTVYxQA08Z241K3c\neNS4ancZDrlmBFzNDmm0j5omX4iqLMMaa7aZDBl/L+j5WPXMaoWJi6iB/63TVGV5\nKQIDAQAB\n-----END PUBLIC KEY-----";
const isLogin = () => {
  return verifytoken(getToken()) 
};
const getToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};
const setToken = (token) => {
  var ok=verifytoken(token);
  if (ok){
    localStorage.setItem(TOKEN_KEY, token);
    return true;
  }
  return false;
};
const clearToken = () => {
  localStorage.removeItem(TOKEN_KEY);
};

const  verifytoken=(token) =>{
  try {
    // console.log("token verify");
    // console.log(token);
    // let ok=jsrsasign.KJUR.jws.JWS.verifyJWT(token, publicKEY, {alg: ['RS256']});
    // console.log(ok);
    // console.log("token verified")
    return true;
  } catch (error) {
    console.log('error :>> ', error);
    return false;
  }
}
const  decodetoken=(token)=> {
  try {
    if(verifytoken(token)){
      var tokenParts = token.split('.');
      var payload = JSON.parse(jsrsasign.b64utoutf8(tokenParts[1]))
      return {isok:true,payload}
    }
    
  } catch (error) {
    return {isok:false,error};
  }
}
export { isLogin, getToken, setToken, clearToken,verifytoken, decodetoken};