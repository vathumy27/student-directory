import StudentList from "../components/StudentList";

 function Home({ students }) {
  return (
    <div>
      <StudentList students={students} />
    </div>
  );
}
export default Home