import { Component } from "react";

import { Rings } from "react-loader-spinner";

import CryptocurrenciesList from "../CryptocurrenciesList/CryptoList";

import "./CryptoHome.css";

class CryptocurrencyTracker extends Component {
  state = { isLoading: true, cryptoList: [] };

  componentDidMount() {
    this.getCryptoCurrency();
  }

  getCryptoCurrency = async () => {
    const response = await fetch(
      "https://apis.ccbp.in/crypto-currency-converter",
    );
    const data = await response.json();
    const updatedData = data.map((item) => ({
      id: item.id,
      currencyName: item.currency_name,
      currencyLogo: item.currency_logo,
      usdValue: item.usd_value,
      euroValue: item.euro_value,
    }));
    this.setState({ cryptoList: updatedData, isLoading: false });
  };

  renderLoader = () => (
    <div data-testid="loader" className="loader-container">
      <Rings type="Rings" color="#ffffff" height={80} width={80} />
    </div>
  );

  render() {
    const { isLoading, cryptoList } = this.state;

    return (
      <div className="Cryptocurrency-track-app">
        <h1 className="main-CryptocurrencyTracker-heading">
          Cryptocurrency Trackers
        </h1>
        <img
          className="Crypto-image"
          src="https://assets.ccbp.in/frontend/react-js/cryptocurrency-bg.png"
          alt="cryptocurrency"
        />
        {isLoading ? (
          this.renderLoader()
        ) : (
          <CryptocurrenciesList cryptoList={cryptoList} />
        )}
      </div>
    );
  }
}
export default CryptocurrencyTracker;
