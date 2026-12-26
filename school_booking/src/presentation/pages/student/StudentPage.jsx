import { StudentData } from "../../../data/data";
const StudentPage = ()=>{
    return (
        <div>
            <div>
                {StudentData.map((item)=>(
                    <><h1>Student Name  : {item.name}</h1>
                    <h1>Student Age : {item.age}</h1>
                    <h1>Student gender : {item.gender}</h1>
                    <h1>Student PhoneNumber : {item.phoneNumber}</h1>
                    <h1>Student Class : {item.class}</h1>
                    </>
                ))}
            </div>
        </div>
    );
};

export default StudentPage;