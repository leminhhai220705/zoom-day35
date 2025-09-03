import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSun, faCloud, faCloudMoonRain, faFaceSmile } from "@fortawesome/free-solid-svg-icons";

const WeatherIcon = (props) => {
  const { id } = props;

  const icons = {
    sun: faSun,
    cloud: faCloud,
    "cloud-moon-rain": faCloudMoonRain,
  };

  return <FontAwesomeIcon icon={icons[id]} className="text-white text-[80px]" />;
};

const Weather = () => {
  const updateCurrentTime = () => {
    const date = new Date();
    return date.toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  const [position, setPosition] = useState(null);
  const [time, setTime] = useState(updateCurrentTime());

  const weatherData = {
    hanoi: { city: "Hà Nội", temp: 28, weather: "Sunny", humidity: 65, id: "sun" },
    hcm: { city: "TP.HCM", temp: 32, weather: "Cloudy", humidity: 78, id: "cloud" },
    danang: { city: "Đà Nẵng", temp: 30, weather: "Light rain", humidity: 82, id: "cloud-moon-rain" },
  };

  useEffect(() => {
    const interval = setInterval(() => setTime(updateCurrentTime()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-[370px] max-w-full h-[370px] min-h-[300px] bg-blue-700 relative flex flex-col rounded-[25px] mx-auto mt-24">
      <select
        className="absolute top-3 right-3 border rounded px-2 py-1 outline-none"
        onChange={(e) => setPosition(weatherData[e.target.value])}
      >
        <option value="">Choose one</option>
        {Object.keys(weatherData).map((key, index) => (
          <option key={index} value={key}>
            {weatherData[key].city}
          </option>
        ))}
      </select>

      {position ? (
        <div className="flex flex-col justify-around px-5 h-[70%] mt-auto mb-10 text-blue-200">
          <div className="flex justify-between text-white">
            <div>{position.city}</div>
            <div>{time}</div>
          </div>

          <div className="flex flex-col justify-center items-center gap-2 flex-1">
            <i className={`fa-solid fa-${position.id} text-white text-[80px]`}></i>
            <WeatherIcon id={position.id} />
            <span className="text-white">{position.weather}</span>
          </div>

          <div className="flex justify-between">
            <div>{position.humidity}%</div>
            <div>{position.temp}°C</div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col justify-center items-center gap-4 h-[70%] mt-auto mb-10 px-4 text-blue-200">
          <FontAwesomeIcon className="text-7xl" icon={faFaceSmile} />
          <span>Ops! Let's choose one to try ^^</span>
        </div>
      )}
    </div>
  );
};

export default Weather;
