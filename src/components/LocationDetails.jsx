import { Link, useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";

function LocationDetails() {
  const { id } = useParams();
  const { data: hotels, isLoading } = useFetch("/db.json", []);

  if (isLoading) {
    return <p role="status">Loading hotel details…</p>;
  }

  const hotel = hotels.find((item) => String(item.id) === String(id));

  if (!hotel) {
    return (
      <section className="hotel-details">
        <Link to="/">← Back to hotels</Link>
        <p role="alert">Hotel not found.</p>
      </section>
    );
  }

  const hasCoordinates =
    hotel.latitude != null &&
    hotel.longitude != null &&
    Number.isFinite(Number(hotel.latitude)) &&
    Number.isFinite(Number(hotel.longitude));

  const mapLocation = hasCoordinates
    ? `${hotel.latitude},${hotel.longitude}`
    : `${hotel.smart_location}, Iran`;

  const mapTitle = hasCoordinates
    ? `Map showing ${hotel.name}`
    : `Map showing ${hotel.smart_location}`;

  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    mapLocation,
  )}&z=${hasCoordinates ? 15 : 11}&output=embed`;

  return (
    <section className="hotel-details">
      <Link to="/">← Back to hotels</Link>

      <div className="hotel-details__layout">
        <div className="hotel-details__content">
          <h1>{hotel.name}</h1>

          <p className="hotel-details__location">
            {hotel.smart_location} · ★ {hotel.rating}
          </p>

          <img
            className="hotel-details__image"
            src={hotel.picture_url}
            alt={hotel.name}
            onError={(event) => {
              event.currentTarget.src = "/placeholder-hotel.jpg";
            }}
          />

          <p>{hotel.description}</p>

          <p>
            {hotel.guests} guests · {hotel.bedrooms} bedrooms · {hotel.beds}{" "}
            beds
          </p>

          <p>
            <strong>${hotel.price_per_night}</strong> / night
          </p>

          <h2>Amenities</h2>
          <ul>
            {hotel.amenities.map((amenity) => (
              <li key={amenity}>{amenity}</li>
            ))}
          </ul>
        </div>

        <section className="hotel-details__map-section">
          <h2>{mapTitle}</h2>

          <iframe
            title={mapTitle}
            src={mapUrl}
            width="100%"
            height="360"
            loading="lazy"
            style={{ border: 0 }}
            allowFullScreen
          />

          {!hasCoordinates && (
            <p className="hotel-details__map-note">
              This map displays the general city area. Exact coordinates are not
              available.
            </p>
          )}
        </section>
      </div>
    </section>
  );
}

export default LocationDetails;
