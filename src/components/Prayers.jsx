import { memo } from "react";

const Prayers = ({ name, time }) => {
  return (
    <div className="prayer">
      <p className="prayerName">{name} :</p>
      <p className="prayerTime">{time} </p>
    </div>
  );
};

export default memo(Prayers);

// 31: 00
