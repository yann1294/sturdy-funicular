import rooms from "@/data/rooms.json";
import RoomCard from "@/components/RoomCard";
import Heading from "@/components/Heading";

export default function Home() {
  return (
    <>
      <Heading title="Available Rooms" />
      {rooms.length > 0 ? (
        <ul>
          {rooms.map((room) => (
            <RoomCard key={room.$id} room={room} />
          ))}
        </ul>
      ) : (
        <p>No rooms available.</p>
      )}
    </>
  );
}
