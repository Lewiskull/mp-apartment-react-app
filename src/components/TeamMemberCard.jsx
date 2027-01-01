function TeamMemberCard({ member }) {
  return (
    <div className="p-4 border rounded w-60">
      {member.imageUrl && (
        <img
          src={member.imageUrl}
          alt={member.imageAlt}
          className="w-full h-48 object-cover rounded"
        />
      )}
      <h2 className="font-bold mt-2">{member.name}</h2>
      <p>{member.role}</p>
    </div>
  );
}

export default TeamMemberCard;
