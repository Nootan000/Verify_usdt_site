async function connectWallet() {
  if (window.ethereum) {
    try {
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      await provider.send("eth_requestAccounts", []);
      const signer = provider.getSigner();
      const address = await signer.getAddress();
      document.getElementById("address").innerText = "Connected: " + address;
    } catch (err) {
      alert("Connection rejected!");
    }
  } else {
    alert("No wallet detected.");
  }
}

document.getElementById("connectBtn").addEventListener("click", connectWallet);
