"use client";

import Snowfall from "react-snowfall";

export default function Snow() {
  const itsTime = new Date().getMonth() === 11;
  if (!itsTime) return null;
  return (
    <div className="fixed inset-0 -z-10">
      <Snowfall
        color="#607d8b"
        snowflakeCount={300}
        enable3DRotation={true}
        radius={[0.8, 3]}
      />
    </div>
  );
}
