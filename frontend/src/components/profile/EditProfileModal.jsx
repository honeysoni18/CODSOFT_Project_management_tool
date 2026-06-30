import { useState } from "react";
import { updateProfile } from "../../services/userService";

const EditProfileModal = ({
    user,
    closeModal,
    refresh
}) => {

    const [name, setName] = useState(user.name);

    const submit = async (e) => {

        e.preventDefault();

        await updateProfile({

            name

        });

        refresh();

        closeModal();

    };

    return (

        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">

            <div className="bg-white rounded-xl p-8 w-[500px]">

                <h1 className="text-3xl font-bold mb-6">

                    Edit Profile

                </h1>

                <form onSubmit={submit}>

                    <input

                        className="border rounded p-3 w-full mb-5"

                        value={name}

                        onChange={(e)=>setName(e.target.value)}

                    />

                    <div className="flex justify-end gap-3">

                        <button

                            type="button"

                            onClick={closeModal}

                            className="bg-gray-300 px-5 py-3 rounded"

                        >

                            Cancel

                        </button>

                        <button

                            className="bg-blue-600 text-white px-5 py-3 rounded"

                        >

                            Save

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

};

export default EditProfileModal;