import { ImageResponse } from "next/og";

export const alt =
  "ONDAREUM 온다름. 진료와 수업에만 집중하세요. 24시간 응대와 예약은 온다름 AI 실장이 맡습니다.";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#F5F5F0",
          color: "#064E3B",
        }}
      >
        <div
          style={{
            width: 28,
            height: "100%",
            background: "#064E3B",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "72px 80px",
            flex: 1,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <div
              style={{
                width: 18,
                height: 18,
                borderRadius: 999,
                background: "#064E3B",
              }}
            />
            <div
              style={{
                display: "flex",
                fontSize: 28,
                letterSpacing: "0.22em",
                fontWeight: 700,
              }}
            >
              ONDAREUM
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                display: "flex",
                width: 280,
                height: 180,
                borderRadius: 36,
                background: "#FFFFFF",
                border: "1px solid rgba(6,78,59,0.12)",
                padding: 28,
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  display: "flex",
                  width: 120,
                  height: 16,
                  borderRadius: 999,
                  background: "#064E3B",
                }}
              />
              <div
                style={{
                  display: "flex",
                  width: 180,
                  height: 14,
                  borderRadius: 999,
                  background: "#E7E4D8",
                }}
              />
              <div
                style={{
                  display: "flex",
                  width: 140,
                  height: 14,
                  borderRadius: 999,
                  background: "#E7E4D8",
                }}
              />
            </div>
            <div
              style={{
                display: "flex",
                width: 220,
                height: 220,
                borderRadius: 48,
                background: "#064E3B",
              }}
            />
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
