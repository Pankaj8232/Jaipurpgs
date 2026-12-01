
import { useForm } from "react-hook-form";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function Form() {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm();

    const navigate = useNavigate();

    const login = localStorage.getItem("login");
    const user = JSON.parse(localStorage.getItem("loggedinuser") || "null");

    const Postenquiry = async (data) => {
        const enquirydata = {
            name: user.name,
            email: user.email,
            message: data.message
        };

        await SendEnquiry(enquirydata);
    };

    const formhandle = async (data) => {
        const enquirydata = {
            name: data.name,
            email: data.email,
            message: data.message
        };

        await SendEnquiry(enquirydata);
    };

    const SendEnquiry = async (enquirydata) => {
        try {
            const response = await fetch("https://pgbackend-umber.vercel.app/addenquiry", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(enquirydata)
            });

            const result = await response.json();

            if (response.ok) {
                toast.success("Enquiry sent successfully!");
                reset();
            } else {
                toast.error(result.message || "Something went wrong");
            }
        } catch (error) {
            toast.error("Unable to send enquiry");
        }
    };

    return (
        <>
            <Toaster position="top-center" />

            {login === "yes" && user ? (
                <form className="enquiryform" onSubmit={handleSubmit(Postenquiry)}>
                    <label className="labelform">Enquiry Form</label>

                    <textarea
                        placeholder="Write your enquiry here..."
                        {...register("message", {
                            required: "Please write your enquiry",
                            minLength: {
                                value: 5,
                                message: "Enquiry must be at least 5 characters"
                            }
                        })}
                    />

                    {errors.message && <p>{errors.message.message}</p>}

                    <button type="submit">Send Enquiry</button>
                </form>
            ) : (
                <form className="enquiryform" onSubmit={handleSubmit(formhandle)}>
                    <label className="labelform">Enquiry Form</label>

                    <input
                        type="text"
                        placeholder="Enter your name"
                        className="name"
                        {...register("name", {
                            required: "Name is required",
                            minLength: {
                                value: 5,
                                message: "Please enter valid name"
                            }
                        })}
                    />

                    <p className="inputalert">{errors.name?.message}</p>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        className="email"
                        {...register("email", {
                            required: "Email is required"
                        })}
                    />

                    <p className="inputalert">{errors.email?.message}</p>

                    <input
                        type="text"
                        placeholder="Enter your Enquiry"
                        className="enquirymessage"
                        {...register("message", {
                            required: "Enquiry is required",
                            minLength: {
                                value: 5,
                                message: "Please enter a valid enquiry"
                            }
                        })}
                    />

                    <p className="inputalert">{errors.message?.message}</p>

                    <button type="submit">Submit</button>
                </form>
            )}
        </>
    );
}

export { Form };
