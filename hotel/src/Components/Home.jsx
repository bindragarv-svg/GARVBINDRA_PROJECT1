import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import Navbar from "./Navbar";
import {
  IoStarSharp,
} from "react-icons/io5";
import BookingSearchCard from "./Search";
import { setHotel } from "../Redux/hotelSlice";
import { HiH1 } from "react-icons/hi2";



const FEATURED_COUNT = 8;

export default function Home() {
  const [destinationSearch, setDestinationSearch] = useState("");
  const [featuredHotels, setFeaturedHotels] = useState([]);
  const [loadingFeatured, setLoadingFeatured] = useState(true);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchFeatured() {
      try {
        setLoadingFeatured(true);
        const res = await fetch(
          `https://demohotelsapi.pythonanywhere.com/hotels?limit=${FEATURED_COUNT}&skip=0`
        );
        const result = await res.json();
        setFeaturedHotels(result.data || []);
      } catch {
        setFeaturedHotels([]);
      } finally {
        setLoadingFeatured(false);
      }
    }

    fetchFeatured();
  }, []);

  const openDetails = (hotel) => {
    dispatch(
      setHotel({
        id: hotel.id,
        name: hotel.name,
        thumbnail: hotel.thumbnail,
        description: hotel.description,
        location: hotel.location,
        rating: hotel.rating,
        price: hotel.price,
      })
    );
    navigate("/details");
  };

  return (
    <div className="font-sans text-ink bg-white">
      <section className="relative min-h-[640px] md:min-h-[720px] flex items-end">
        <div className="absolute inset-0 bg-cover bg-center"/>
        <div  />

        <Navbar transparent />

        <div className="relative w-full max-w-6xl mx-auto px-4 md:px-6 pt-32 pb-16 md:pb-24"
        style={{
          backgroundColor:"red",
        }}>
          <h1 className="uppercase text-gold " style={{ color: "yellow" }}>
            Hotels
          </h1>
          <p className="text-white/80 text-base md:text-lg max-w-xl mb-10"
            style ={{
              fontSize:"30px",
              color:"yellow"
            }}>
            Search hotels.
          </p>

          <BookingSearchCard initialSearchText={destinationSearch} />
        </div>
      </section>

      <section style={{
        height:"100px",
        backgroundColor:"aqua",
        marginTop:"20px",
        paddingTop:"40px",
        textAlign:"center",
  
      }}>
        <div style= {{
          height:"100px",
          backgroundColor:"aqua",
        }}>
              <h2 className="font-display text-3xl md:text-4xl text-navy"
              style={{
                textDecoration:"2px wavy underline black",
                textUnderlineOffset:"4px",
                fontSize:"60px",
                marginBottom:"20px"
    
              }}>
              Featured Hotels
            </h2>          
        </div>

        {loadingFeatured ? (
          <p className="text-ink/50 text-sm">Loading featured hotels...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          style = {{
            backgroundColor:"aqua"
          }}>
            {featuredHotels.map((hotel) => (
              <FeaturedHotelCard
                key={hotel.id}
                hotel={hotel}
                onViewDetails={() => openDetails(hotel)}
              />
            ))}
          </div>
        )}
      </section>

    </div>
  );
}

function FeaturedHotelCard({ hotel, onViewDetails }) {
  return (
    <div style ={{
      backgroundColor:"burlywood"
    }} >
      <div className="h-44 overflow-hidden">
        <img
          src={hotel.thumbnail}
          alt={hotel.name}
          onClick={onViewDetails}
        />
      </div>
      <div className="p-4">
        <h3
          onClick={onViewDetails}
          className="font-display text-base text-navy mb-1 cursor-pointer hover:text-gold transition-colors line-clamp-1"
        >
          {hotel.name}
        </h3>
        <p className="text-xs text-ink/50 mb-2">{hotel.location}</p>

        <div className="flex items-center gap-1 mb-3">
          {Array.from({ length: Math.ceil(hotel.rating || 0) }).map((_, i) => (
            <IoStarSharp key={i} color="#c9973f" size={13} />
          ))}
        </div>

        <div className="flex items-center justify-between mb-3">
          <span className="text-navy font-semibold text-sm">
            ₹ {hotel.price}
          </span>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={onViewDetails}
            className="flex-1 text-xs bg-red-400 font-semibold rounded-lg border border-navy text-navy py-2 hover:bg-orange-600 hover:text-white transition-colors duration-300 cursor-pointer"
          >
            View Details
          </button>
          
        </div>
      </div>
    </div>
  );
}

