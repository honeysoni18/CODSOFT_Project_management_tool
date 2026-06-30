const ConfirmModal = ({

    title,

    message,

    onConfirm,

    onCancel

}) => {

    return (

        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">

            <div className="bg-white rounded-xl p-8 w-[450px]">

                <h2 className="text-2xl font-bold">

                    {title}

                </h2>

                <p className="mt-4 text-gray-500">

                    {message}

                </p>

                <div className="flex justify-end gap-4 mt-8">

                    <button

                        onClick={onCancel}

                        className="bg-gray-300 px-5 py-2 rounded"

                    >

                        Cancel

                    </button>

                    <button

                        onClick={onConfirm}

                        className="bg-red-600 text-white px-5 py-2 rounded"

                    >

                        Delete

                    </button>

                </div>

            </div>

        </div>

    );

};

export default ConfirmModal;