import CryptocurrencyItem from "../CryptocurrencyItem/CryptoItem";

import "./CryptoList.css";

const CryptocurrenciesList = (props) => {
  const { cryptoList } = props;
  return (
    <div className="crypto-list-container">
      <div className="crypto-table-header">
        <p>Coin Type</p>
        <div className="crypto-values-container">
          <p>USD</p>
          <p>EURO</p>
        </div>
      </div>

      <ul className="crypto-list">
        {cryptoList.map((eachItem) => (
          <CryptocurrencyItem key={eachItem.id} cryptoDetails={eachItem} />
        ))}
      </ul>
    </div>
  );
};
export default CryptocurrenciesList;
