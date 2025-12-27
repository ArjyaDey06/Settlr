import { useParams } from "react-router-dom";

export default function UserChat() {
  const { propertyId } = useParams();
  return <h1>Chat for Property: {propertyId}</h1>;
}
