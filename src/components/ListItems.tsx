function ListItems() {
  const students = ["Kholik", "Joko", "Budi", "Siti"];
  return (
    <ul>
      {students.map((student, index) => (
        <li key={index}>{student}</li>
      ))}
    </ul>
  );
}
export default ListItems;