// Основной компонент конвертера валют
const CurrencyConverter = () => {
  // Фиксированные курсы валют относительно базовой валюты (USD)
  const exchangeRates = {
    USD: 1.0,      // Доллар США (базовая валюта)
    EUR: 0.85,     // Евро
    GBP: 0.73,     // Британский фунт
    JPY: 110.15,   // Японская йена
    CAD: 1.25,     // Канадский доллар
    AUD: 1.35,     // Австралийский доллар
    CHF: 0.92,     // Швейцарский франк
    CNY: 6.45,     // Китайский юань
    RUB: 75.50     // Российский рубль
  };
  
  // Информация о валютах для отображения
  const currencies = [
    { code: "USD", name: "Доллар США", flag: "🇺🇸" },
    { code: "EUR", name: "Евро", flag: "🇪🇺" },
    { code: "GBP", name: "Фунт стерлингов", flag: "🇬🇧" },
    { code: "JPY", name: "Японская йена", flag: "🇯🇵" },
    { code: "CAD", name: "Канадский доллар", flag: "🇨🇦" },
    { code: "AUD", name: "Австралийский доллар", flag: "🇦🇺" },
    { code: "CHF", name: "Швейцарский франк", flag: "🇨🇭" },
    { code: "CNY", name: "Китайский юань", flag: "🇨🇳" },
    { code: "RUB", name: "Российский рубль", flag: "🇷🇺" }
  ];
  
  // Состояние компонента
  const [amount, setAmount] = React.useState(100);
  const [fromCurrency, setFromCurrency] = React.useState("USD");
  const [toCurrency, setToCurrency] = React.useState("EUR");
  const [convertedAmount, setConvertedAmount] = React.useState(0);
  
  // Функция для конвертации валют
  const convertCurrency = () => {
    // Конвертируем сумму в базовую валюту (USD), затем в целевую валюту
    const amountInUSD = amount / exchangeRates[fromCurrency];
    const result = amountInUSD * exchangeRates[toCurrency];
    setConvertedAmount(result);
  };
  
  // Функция для обмена выбранных валют местами
  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };
  
  // Функция для выбора валюты из сетки
  const selectCurrency = (currencyCode) => {
    setFromCurrency(currencyCode);
  };
  
  // Выполняем конвертацию при каждом изменении amount, fromCurrency или toCurrency
  React.useEffect(() => {
    convertCurrency();
  }, [amount, fromCurrency, toCurrency]);
  
  // Получаем курс обмена для отображения
  const getExchangeRate = () => {
    return (exchangeRates[toCurrency] / exchangeRates[fromCurrency]).toFixed(4);
  };
  
  // Форматирование числа с разделителями тысяч
  const formatNumber = (num) => {
    return num.toLocaleString('ru-RU', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };
  
  return (
    <div className="app-container">
      <h1 className="app-title">Конвертер Валют</h1>
      <p className="app-subtitle">Фиксированные курсы обмена</p>
      
      <div className="converter-container">
        {/* Секция ввода исходной суммы */}
        <div className="conversion-section">
          <div className="section-title">
            <i className="fas fa-money-bill-wave"></i>
            <span>У меня есть</span>
          </div>
          <div className="currency-input-container">
            <input 
              type="number" 
              className="currency-amount" 
              value={amount} 
              onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
              min="0"
              step="0.01"
            />
            <select 
              className="currency-selector" 
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
            >
              {currencies.map(currency => (
                <option key={currency.code} value={currency.code}>
                  {currency.code}
                </option>
              ))}
            </select>
          </div>
        </div>
        
        {/* Кнопка обмена валют */}
        <div className="swap-button-container">
          <button className="swap-button" onClick={swapCurrencies}>
            <i className="fas fa-exchange-alt"></i>
          </button>
        </div>
        
        {/* Секция вывода результата */}
        <div className="conversion-section">
          <div className="section-title">
            <i className="fas fa-coins"></i>
            <span>Я получу</span>
          </div>
          <div className="currency-input-container">
            <input 
              type="text" 
              className="currency-amount" 
              value={formatNumber(convertedAmount)} 
              readOnly 
            />
            <select 
              className="currency-selector" 
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
            >
              {currencies.map(currency => (
                <option key={currency.code} value={currency.code}>
                  {currency.code}
                </option>
              ))}
            </select>
          </div>
        </div>
        
        {/* Отображение курса обмена */}
        <div className="exchange-rate">
          <div className="rate-value">1 {fromCurrency} = {getExchangeRate()} {toCurrency}</div>
          <div className="rate-label">Текущий курс обмена</div>
        </div>
        
        {/* Сетка доступных валют */}
        <div className="currencies-info">
          <div className="currencies-title">
            <i className="fas fa-globe-americas"></i>
            <span>Доступные валюты</span>
          </div>
          <div className="currencies-grid">
            {currencies.map(currency => (
              <div 
                key={currency.code} 
                className={`currency-card ${fromCurrency === currency.code ? 'active' : ''}`}
                onClick={() => selectCurrency(currency.code)}
              >
                <div className="currency-flag">{currency.flag}</div>
                <div className="currency-code">{currency.code}</div>
                <div className="currency-name">{currency.name}</div>
                <div className="currency-rate">
                  1 USD = {(exchangeRates[currency.code] / exchangeRates.USD).toFixed(2)} {currency.code}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="footer">
        <p>Курсы валют являются фиктивными и используются для демонстрации</p>
      </div>
    </div>
  );
};