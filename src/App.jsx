import { useEffect, useState } from "react";
import Prayers from "./components/Prayers";

function App() {
  const [prayerTime, setPriyerTime] = useState({});
  const [prayerDate, setPriyerDate] = useState("");
  const [city, setCity] = useState("Algiers");

  const cities = [
    { name: "الجزائر العاصمة", value: "Algiers" },
    { name: "وهران", value: "Oran" },
    { name: "قسنطينة", value: "Constantine" },
    { name: "عنابة", value: "Annaba" },
    { name: "سطيف", value: "Setif" },
  ];

  useEffect(() => {
    const fetchPrayerTime = async () => {
      try {
        const respose = await fetch(
          `https://api.aladhan.com/v1/timingsByCity/11-09-2025?city=${city}&country=Algeria&method=2`
        );
        const dataPrayer = await respose.json();
        setPriyerTime(dataPrayer.data.timings);
        setPriyerDate(dataPrayer.data.date.gregorian.date);
        console.log(dataPrayer);
        console.log(dataPrayer.data.timings);
        console.log(dataPrayer.data.date.gregorian.date);
      } catch (error) {
        console.error(error);
      }
    };
    fetchPrayerTime();
  }, [city]);
  console.log(city);

  const formatTimes = (time) => {
    if (!time) {
      return "00:00";
    }
    let [hours, minutes] = time.split(":").map(Number);
    const perd = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    return `${hours}:${minutes < 10 ? "0" + minutes : minutes} ${perd}`;
  };

  return (
    <section>
      <div className="container">
        <div className="topSec">
          <div className="City">
            <h3>الجزائر</h3>
            <select
              name=""
              id="sl"
              onChange={(e) => {
                setCity(e.target.value);
              }}
            >
              {cities.map((city) => (
                <option value={city.value} key={city.value}>
                  {city.name}
                </option>
              ))}
            </select>
          </div>
          <div className="date">
            <h3>التاريخ</h3>
            <h4>{prayerDate}</h4>
          </div>
        </div>
        <Prayers name="الفجر" time={formatTimes(prayerTime.Fajr)} />
        <Prayers name="الضهر" time={formatTimes(prayerTime.Dhuhr)} />
        <Prayers name="العصر" time={formatTimes(prayerTime.Asr)} />
        <Prayers name="المغرب" time={formatTimes(prayerTime.Maghrib)} />
        <Prayers name="العشاء" time={formatTimes(prayerTime.Isha)} />
      </div>
    </section>
  );
}

export default App;
