import axios from 'axios';
import { useEffect } from 'react'
import { BASE_URL } from '../utils/constant';
import { useDispatch, useSelector } from 'react-redux';
import { addRequests, removeRequest } from '../utils/requestSlice';

const Requests = () => {
  const requests = useSelector((store)=>store.requests)
  const dispatch = useDispatch();



  const reviewRequest = async(status,_id) =>{

    try {
      const res =  await axios.post(BASE_URL + "/request/review/"+status+"/"+_id,{},
        {withCredentials:true,});

        dispatch(removeRequest(_id));
      
    } catch (err) {
      console.error(err.message);
      
    }

  }
  const fetchRequests = async() =>{

    try {
      const res = await axios.get(BASE_URL + "/user/requests/recieved",
        {withCredentials:true,}
      );
      dispatch(addRequests(res.data.data));

      
    } catch (err) {
      console.error(err.message);
      
    }

  };

  useEffect(()=>{
    fetchRequests()

  },[]);

  if(!requests) return;
    if(requests.length === 0)
      return <h1 className='flex justify-center my-10 text-3xl'>No Requests Found</h1>;

  return (
    <div className='text-center my-18'>
        <h1 className='text-bold text-white text-3xl'>Connections Requests</h1>

        {requests.map((request) => {
        const {_id,firstName, lastName,photoUrl,age,gender,about} = request.fromUserId;

        return (

        <div key={_id} className='flex justify-between items-center m-4 p-4 border rounded-lg bg-base-400 w-2/3 mx-auto'> 
        <div> <img src={photoUrl} alt="photo" className='w-20 h-20 rounded-full' /></div>
        <div className='text-left mx-4'>
          <h2 className='font-bold text-xl'>{firstName + "" + lastName}</h2>
        { age && gender && <p>{age +""+ gender}</p> }
          <p>{about}</p>
        </div>

        <div>
           <button className="btn btn-primary mx-2" onClick={()=>reviewRequest("rejected",request._id)}>
             Rejected
            </button>

          <button className="btn btn-secondary mx-2" onClick={()=>reviewRequest("accepted",request._id)}>
             Accepted
            </button>  
        </div>
         
         

        </div>
        )
        }
         )}
    </div>
  )
}

export default Requests