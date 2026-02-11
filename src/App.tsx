import { useState } from "react";

// 픽셀 하트 컴포넌트
const PixelHeart = ({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) => (
  <svg
    viewBox="0 0 9 8"
    fill="currentColor"
    className={className}
    style={style}
    xmlns="http://www.w3.org/2000/svg"
    shapeRendering="crispEdges" // 픽셀 경계를 선명하게
  >
    <path d="M2 0h2v1H2zM5 0h2v1H5zM1 1h7v1H1zM0 2h9v2H0zM1 4h7v1H1zM2 5h5v1H2zM3 6h3v1H3zM4 7h1v1H4z" />
  </svg>
);

function App() {
  const [accepted, setAccepted] = useState(false);
  const [noBtnPosition, setNoBtnPosition] = useState<{
    top: string | number;
    left: string | number;
    position?: "absolute" | "static";
  }>({
    top: "auto",
    left: "auto",
    position: "static",
  });

  // URL에서 ?name=... 가져오기
  const queryParams = new URLSearchParams(window.location.search);
  const name = queryParams.get("name") || "Valentine";
  const date = queryParams.get("date") || "Feb 14, 2026";
  const time = queryParams.get("time") || "7:00 PM";
  const location = queryParams.get("location") || "Anywhere you like";

  // "No" 버튼 위로 마우스가 올라가면 도망가는 함수
  const moveButton = () => {
    // 부모 컨테이너(카드) 안에서만 움직이도록 제한
    const container = document.getElementById("card-container");
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    const btnWidth = 100; // 대략적인 버튼 너비
    const btnHeight = 60; // 대략적인 버튼 높이

    // 카드 내부의 안전한 영역 계산 (패딩 고려)
    const maxX = containerRect.width - btnWidth - 40;
    const maxY = containerRect.height - btnHeight - 40;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    setNoBtnPosition({
      top: `${randomY}px`,
      left: `${randomX}px`,
      position: "absolute",
    });
  };

  return (
    <div className="min-h-screen bg-[#ffccdd] flex flex-col items-center justify-center p-4 overflow-hidden relative font-pixel">
      {/* 배경 장식 (떠다니는 하트들) - 픽셀 느낌 */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <PixelHeart
            key={i}
            className="absolute text-pink-400 opacity-60 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 2 + 1}rem`,
              animationDuration: `${Math.random() * 3 + 2}s`,
              filter: "drop-shadow(2px 2px 0px rgba(255,255,255,0.5))",
            }}
          />
        ))}
      </div>

      <div className="z-10 text-center w-full max-w-4xl px-4 flex justify-center">
        {accepted ? (
          <div className="flex flex-col items-center animate-bounce-in w-full">
            <div className="bg-white p-4 md:p-8 border-4 md:border-8 border-black shadow-[8px_8px_0_rgba(0,0,0,0.2)] md:shadow-[16px_16px_0_rgba(0,0,0,0.2)] max-w-2xl w-full max-w-[100%] relative mx-auto">
              {/* 티켓 구멍 장식 */}
              <div className="absolute -left-2 md:-left-4 top-1/2 w-4 h-4 md:w-8 md:h-8 bg-[#ffccdd] rounded-full transform -translate-y-1/2 border-r-2 md:border-r-4 border-black"></div>
              <div className="absolute -right-2 md:-right-4 top-1/2 w-4 h-4 md:w-8 md:h-8 bg-[#ffccdd] rounded-full transform -translate-y-1/2 border-l-2 md:border-l-4 border-black"></div>

              <div className="border-2 md:border-4 border-dashed border-gray-300 p-4 md:p-6 flex flex-col gap-4 md:gap-6">
                <h1 className="text-2xl md:text-5xl font-bold text-red-600 drop-shadow-[1px_1px_0_#000] md:drop-shadow-[2px_2px_0_#000] mb-2 md:mb-4">
                  YOU ARE INVITED
                  <br />
                  TO A DATE! 🎟️
                </h1>

                <div className="grid gap-4 md:gap-6 text-left">
                  <div className="bg-pink-100 p-3 md:p-4 border-2 md:border-4 border-black shadow-[2px_2px_0_#000] md:shadow-[4px_4px_0_#000] min-w-0">
                    <span className="block text-xs md:text-sm text-pink-500 font-bold mb-1">
                      WHEN?
                    </span>
                    <span className="text-lg md:text-3xl text-black font-bold block truncate">
                      {date}
                    </span>
                  </div>

                  <div className="bg-blue-100 p-3 md:p-4 border-2 md:border-4 border-black shadow-[2px_2px_0_#000] md:shadow-[4px_4px_0_#000] min-w-0">
                    <span className="block text-xs md:text-sm text-blue-500 font-bold mb-1">
                      TIME?
                    </span>
                    <span className="text-lg md:text-3xl text-black font-bold block truncate">
                      {time}
                    </span>
                  </div>

                  <div className="bg-yellow-100 p-3 md:p-4 border-2 md:border-4 border-black shadow-[2px_2px_0_#000] md:shadow-[4px_4px_0_#000] min-w-0">
                    <span className="block text-xs md:text-sm text-yellow-600 font-bold mb-1">
                      WHERE?
                    </span>
                    <span className="text-lg md:text-3xl text-black font-bold block truncate">
                      {location}
                    </span>
                  </div>
                </div>

                <div className="mt-2 md:mt-4 border-t-2 md:border-t-4 border-black pt-3 md:pt-4 flex justify-between items-end">
                  <div className="text-left">
                    <div className="text-[10px] md:text-xs text-gray-500 mb-1">
                      ADMIT ONE
                    </div>
                    <div className="text-lg md:text-2xl font-bold">
                      See you soon!
                    </div>
                  </div>
                  <div className="text-2xl md:text-4xl animate-pulse">💖</div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div
            id="card-container"
            className="bg-white p-6 md:p-12 border-4 md:border-8 border-black shadow-[8px_8px_0_rgba(0,0,0,0.2)] md:shadow-[12px_12px_0_rgba(0,0,0,0.2)] w-full mx-4 relative min-h-[500px] md:min-h-[600px] flex flex-col justify-center items-center"
          >
            <h1 className="text-3xl md:text-5xl font-bold text-pink-600 mb-12 md:mb-16 leading-relaxed tracking-wide drop-shadow-[1px_1px_0_#000] md:drop-shadow-[2px_2px_0_#000]">
              <span className="text-red-500 bg-yellow-200 px-2 border-b-2 md:border-b-4 border-black inline-block transform -rotate-2">
                {name}
              </span>
              <br className="md:hidden" />
              <span className="inline-block mt-2 md:mt-0">will you be my</span>
              <br />
              <span className="inline-block mt-2">Valentine? 🌹</span>
            </h1>

            <div className="flex flex-col md:flex-row gap-4 md:gap-8 justify-center items-center w-full">
              <button
                onClick={() => setAccepted(true)}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 md:py-6 md:px-8 text-lg md:text-xl border-4 border-black shadow-[4px_4px_0_#000] md:shadow-[6px_6px_0_#000] hover:translate-y-1 hover:shadow-[2px_2px_0_#000] active:translate-y-2 active:shadow-none transition-all z-20 w-40 md:w-auto"
              >
                Yes 💖
              </button>

              <button
                onMouseEnter={moveButton}
                onClick={moveButton}
                style={
                  noBtnPosition.position === "absolute"
                    ? {
                        position: "absolute",
                        top: noBtnPosition.top,
                        left: noBtnPosition.left,
                        transition: "all 0.1s steps(5)", // 픽셀 느낌 움직임
                      }
                    : {}
                }
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 md:py-6 md:px-8 text-lg md:text-xl border-4 border-black shadow-[4px_4px_0_#000] md:shadow-[6px_6px_0_#000] z-20 w-40 md:w-auto whitespace-nowrap"
              >
                No 😢
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
