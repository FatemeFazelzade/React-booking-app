import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";

function HotelCard({ item }) {
  const visibleAmenities = item.amenities.slice(0, 4);
  const extra = item.amenities.length - visibleAmenities.length;

  return (
    <Link
      to={`/locations/${item.id}`}
      className="hotel-card-link"
      aria-label={`View details for ${item.name}`}
    >
      <article className="hotel-card">
        <div className="hotel-card__img-wrap">
          <img
            src={item.picture_url}
            alt={item.name}
            loading="lazy"
            onError={(event) => {
              event.currentTarget.src = "/placeholder-hotel.jpg";
            }}
          />
          <span className="hotel-card__badge">{item.smart_location}</span>
        </div>

        <div className="hotel-card__body">
          <div className="hotel-card__header">
            <h3 className="hotel-card__name">{item.name}</h3>
            <span className="hotel-card__rating">★ {item.rating}</span>
          </div>

          <p className="hotel-card__meta">
            {item.guests} guests · {item.bedrooms} bd · {item.beds} beds
          </p>

          <ul className="hotel-card__amenities" aria-label="Amenities">
            {visibleAmenities.map((amenity) => (
              <li key={amenity} className="hotel-card__amenity">
                {amenity}
              </li>
            ))}

            {extra > 0 && (
              <li className="hotel-card__amenity hotel-card__amenity--more">
                +{extra} more
              </li>
            )}
          </ul>

          <div className="hotel-card__footer">
            <span className="hotel-card__price">
              <strong>${item.price_per_night}</strong>
              <span className="hotel-card__price-unit"> / night</span>
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}

function LocationList() {
  const { data, isLoading } = useFetch("http://localhost:5000/hotels", []);

  if (isLoading) {
    return (
      <div className="nearby-locations">
        <h2 className="nearby-locations__heading">Nearby Locations</h2>
        <div className="location-grid">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="hotel-card hotel-card--skeleton"
              aria-hidden="true"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <section className="nearby-locations">
      <h2 className="nearby-locations__heading">Nearby Locations</h2>
      <div className="location-grid">
        {data.map((item) => (
          <HotelCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

export default LocationList;
