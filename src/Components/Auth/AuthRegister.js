import React, {useEffect, useState} from "react";
import AuthForm from "./AuthForm";
import { createUser } from "./AuthService"

const AuthRegister = () => {
    const [ newUser, setNewUser] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: ""
    });

    //falg is the state to watch for add/remove updates
    const [add, setAdd] =useState(false);

    useEffect(()=> {
        if (newUser && add) {
        createUser(newUser).then((userCreated) => {
            if (userCreated) {
                alert(
                    `${userCreated.get("firstName")}, you successfully registered`
                    );
            }
        });
        }
    }, [newUser]);

    const onChangeHandler = (e) => {
        e.preventDefaul();
        console.log(e.target);
        const { name, value: newValue } = e.target;
        console.log(newValue);
        setNewUser({ ...newUser, [name]: newValue });
    };
    const onSubmitHandler = (e) => {
        e.preventDefault();
        console.log("submitted:", e.target);

    }
    return (
        <div>
            <AuthForm 
                user={newUser} 
                onChange={onChangeHandler} 
                onSubmit={onSubmitHandler} 
            />
        </div>
    );
};

export default AuthRegister;