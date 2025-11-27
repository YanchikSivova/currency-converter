import { useState, useEffect } from "react";
import './CurrencyConverter.css';
import swapIcon from '../assets/swap.svg'
function CurrencyConverter() {
    const exchangeRates = {
        USD: 1,
        EUR: 0.85,
        CNY: 6.45,
        RUB: 75.50
    };

    const [amount, setAmount] = useState('');
    const [fromCurrency, setFromCurrency] = useState('USD');
    const [toCurrency, setToCurrency] = useState('EUR');
    const [convertedAmount, setConvertedAmount] = useState('');

    const convertCurrency = () => {
        if (!amount || isNaN(amount) || amount <= 0) {
            setConvertedAmount(0);
            return;
        }

        const amountInUSD = parseFloat(amount) / exchangeRates[fromCurrency];
        const result = amountInUSD * exchangeRates[toCurrency];

        setConvertedAmount(result.toFixed(2));
    }

    useEffect(() => {
        convertCurrency();
    }, [amount, fromCurrency, toCurrency]);

    const swapCurrencies = () => {
        setFromCurrency(toCurrency);
        setToCurrency(fromCurrency);
    };

    return (
        <div className="currency-converter">
            <div className="from-currency">
                <div className="currency-select">
                    <select
                        value={fromCurrency}
                        onChange={(e) => setFromCurrency(e.target.value)}>
                        {Object.keys(exchangeRates).map(currency => (
                            <option key={currency} value={currency}>
                                {currency}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="amount-input">
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="Введите сумму"
                        min="0"
                        step="0.1"
                    />
                </div>

            </div>
            <button className="swap-button"
                onClick={swapCurrencies}
            >
                <img src={swapIcon}></img>
            </button>
            <div className="to-currency">
                <div className="result-section">
                    <span className="amount">{convertedAmount}</span>
                </div>
                <div className="currency-select">
                    <select
                        value={toCurrency}
                        onChange={(e) => setToCurrency(e.target.value)}>
                        {Object.keys(exchangeRates).map(currency => (
                            <option key={currency} value={currency}>
                                {currency}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    );
}

export default CurrencyConverter;