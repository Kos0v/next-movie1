import Form from "next/form";
import {formAction} from "@/services/server-actions/form-action";
import {UserInfoComponent} from "@/components/user-info-component/UserInfoComponent";

export const HeaderComponent =async ()=> {
    return (
        <div className="header">
            <h3 className={"logo-name"}>MOVIE</h3>
            <Form action={formAction} className={"header-form"}>
                <input placeholder="movie name" name={"movie"}/>
                <button>search</button>
            </Form>
            <UserInfoComponent/>
        </div>
    );
}