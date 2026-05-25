export default function HeroSection() {
  return (
    <div className="bg-[#eef1ec] min-h-screen p-4">
      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-4">
        
        {/* LEFT SECTION */}
        <div className="col-span-9 flex flex-col gap-4">
          
          {/* TOP HERO */}
          <div className="bg-green-100 rounded-[30px] text-black p-8 grid grid-cols-2 items-center">
            
            {/* TEXT */}
            <div>
              <button className="bg-gray-100 px-4 py-2 rounded-full text-sm mb-6">
                Fashion is Classic
              </button>

              <h1 className="text-6xl text-black font-semibold leading-tight mb-8">
                The Best
                <br />
                Wear House
              </h1>

              <div className="flex items-center gap-5 mb-10">
                <h2 className="text-5xl text-gray-300 font-light">01</h2>

                <div className="w-20 h-[1px] bg-gray-300"></div>

                <div>
                  <h3 className="font-semibold text-lg">Signature Atletico Fits</h3>
                  <p className="text-gray-500 text-sm">
                    Making your dream fashion come true
                    <br />
                    stay with Sequios Styles!
                  </p>
                </div>
              </div>

              <button className="bg-lime-300 px-6 py-3 rounded-full flex items-center gap-5 font-medium">
                View All Products

                <span className="bg-black text-white w-10 h-10 rounded-full flex items-center justify-center">
                  ↗
                </span>
              </button>

              <div className="flex items-center gap-6 mt-20 text-gray-500 text-sm">
                <span>Follow us on:</span>
                <span>🐦</span>
                <span>🎵</span>
                <span>📸</span>
                <span>💼</span>
              </div>
            </div>

            {/* IMAGE */}
            <div className="relative flex justify-center">
              <img
                src="/pic.jpg"
                alt="headphone"
                className="w-[450px]"
              />

              <div className="absolute top-10 left-10 w-5 h-5 bg-gray-300 rounded-full"></div>
              <div className="absolute bottom-20 left-0 w-3 h-3 bg-blue-900 rounded-full"></div>
              <div className="absolute top-40 right-10 w-4 h-4 bg-blue-900 rounded-full"></div>
            </div>
          </div>

          {/* BOTTOM CARDS */}
          <div className="grid grid-cols-3 gap-4">
            
            {/* CARD 1 */}
            <div className="bg-white text-black rounded-[30px] p-5">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-semibold">More Products</h2>
                  <p className="text-gray-500">460 plus items.</p>
                </div>

                <button className="text-red-500 text-xl">♥</button>
              </div>

              <div className="flex gap-3 mt-6">
                <img
                  src="/Car.png"
                  alt=""
                  className="w-20 h-20 object-cover rounded-2xl"
                />

                <img
                  src="/Bat.jpeg"
                  alt=""
                  className="w-20 h-20 object-cover rounded-2xl"
                />

                <img
                  src="/Football.jpeg"
                  alt=""
                  className="w-20 h-20 object-cover rounded-2xl"
                />
              </div>
              <div className="flex gap-3 mt-6">
                <img
                  src="/Basketball.jpeg"
                  alt=""
                  className="w-20 h-20 object-cover rounded-2xl"
                />

                <img
                  src="/basket1.jpeg"
                  alt=""
                  className="w-20 h-20 object-cover rounded-2xl"
                />

                <img
                  src="/Robottoy.jpeg"
                  alt=""
                  className="w-20 h-20 object-cover rounded-2xl"
                />
              </div>
              <div className="flex gap-3 mt-6">
                <img
                  src="/kidstoy.jpg"
                  alt=""
                  className="w-20 h-20 object-cover rounded-2xl"
                />

                <img
                  src="/Base.jpg"
                  alt=""
                  className="w-20 h-20 object-cover rounded-2xl"
                />

                <img
                  src="/racket.jpeg"
                  alt=""
                  className="w-20 h-20 object-cover rounded-2xl"
                />
              </div>
            </div>

            {/* CARD 2 */}
            <div className="bg-white rounded-[30px] p-5 flex flex-col justify-between">
              <div className="flex -space-x-3">
                <img
                  src="/profile1.jpg"
                  alt=""
                  className="w-12 h-12 rounded-full border-2 border-white"
                />

                <img
                  src="/profile2.jpg"
                  alt=""
                  className="w-12 h-12 rounded-full border-2 border-white"
                />

                <img
                  src="/profile3.jpg"
                  alt=""
                  className="w-12 h-12 rounded-full border-2 border-white"
                />
              </div>

              <div className="bg-blue-500 text-white rounded-full w-36 h-36 flex flex-col items-center justify-center mx-auto">
                <h2 className="text-4xl font-bold">5m+</h2>
                <p>Sells</p>
              </div>

              <p className="text-sm text-gray-500 text-center mt-3">
                ⭐ 4.6 reviews
              </p>
            </div>

            {/* CARD 3 */}
            <div className="bg-blue-300 text-black rounded-[30px] overflow-hidden relative">
              <div className="p-5">
                <span className="bg-orange-100 text-orange-500 text-xs px-3 py-1 rounded-full">
                  ❤️ Popular
                </span>

                <h2 className="text-3xl font-semibold mt-5">
                  Nike Air Max
                  <br />
                  Now trending
                  
                </h2>
              </div>

              <img
                src="/Shoe.png"
                alt=""
                className="w-full"
              />

              <button className="absolute top-5 right-5 text-2xl">
                ↗
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="col-span-3 flex flex-col gap-4">
          
          {/* PROFILE */}
          

          {/* COLORS */}
          <div className="bg-white text-black rounded-[30px] p-5">
            <h2 className="text-xl font-semibold mb-4">Popular Colors</h2>

            <div className="flex gap-4">
              <div className="w-10 h-10 bg-blue-500 rounded-full"></div>
              <div className="w-10 h-10 bg-orange-400 rounded-full"></div>
              <div className="w-10 h-10 bg-green-500 rounded-full"></div>
              <div className="w-10 h-10 bg-red-500 rounded-full"></div>
              <div className="w-10 h-10 bg-cyan-400 rounded-full"></div>
            </div>
          </div>

          {/* SMALL CARD */}
          <div className="bg-red-300 text-black rounded-[30px] overflow-hidden p-5 relative">
            <h2 className="text-2xl font-semibold">
              Soccer Jersey
              <br />
              Primium
            </h2>

            <img
              src="/Jersey.png"
              alt=""
              className="mt-5 rounded-2xl"
            />

            
          </div>

          {/* BIG VR CARD */}
          <div className="bg-white text-gray-800 rounded-[30px] overflow-hidden relative flex-1">
            <img
              src="/Shield.jpg"
              alt=""
              className="w-full h-full object-cover"
            />

            <div className="absolute bottom-6 left-6">
              <h2 className="text-3xl font-semibold leading-tight">
                Team Shield
                <br />
                Exclusive
              </h2>

              <p className="text-blue-500 mt-2">
                Boosted with bass
              </p>
            </div>

            
          </div>
        </div>
      </div>
    </div>
  );
}