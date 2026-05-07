import "./CryptoItem.css";

const CryptocurrencyItem = (props) => {
  const { cryptoDetails } = props;
  const { currencyName, currencyLogo, usdValue, euroValue } = cryptoDetails;

  return (
    <li className="crypto-item">
      <div className="crypto-coin-type">
        <img src={currencyLogo} alt={currencyName} className="crypto-logo" />
        <p>{currencyName}</p>
      </div>

      <div className="crypto-values-container">
    <h1 className="main-heading">Cryto Values<h1>
        <p>{usdValue}</p>
        <p>{euroValue}</p>
      </div>
    </li>
  );
};

export default CryptocurrencyItem;
