import { useEffect, useState } from "react";
import { getProfile } from "../services/userService";


import EditProfileModal from "../components/profile/EditProfileModal";
import Spinner from "../components/common/Spinner";

const Profile = () => {
  const [showModal, setShowModal] = useState(false);

  const [user, setUser] = useState(null);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await getProfile();

      setUser(data.user);
    } catch (err) {
      console.log(err);
    }
  };

  if (!user) {
    return <div className="text-center mt-20 text-2xl"><Spinner/></div>;
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="flex items-center gap-8">
          <img
            src={`https://ui-avatars.com/api/?name=${user.name}`}
            alt="avatar"
            className="w-28 h-28 rounded-full"
          />

          <div>
            <h1 className="text-4xl font-bold">{user.name}</h1>

            <p className="text-gray-500 mt-2">{user.email}</p>

            <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full mt-3 inline-block">
              {user.role}
            </span>

            <button
              onClick={() => setShowModal(true)}
              className="mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg"
            >
              Edit Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
  {

showModal && (

<EditProfileModal

user={user}

refresh={loadProfile}

closeModal={()=>setShowModal(false)}

/>

)

}
};

export default Profile;
