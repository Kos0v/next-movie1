import Form from "next/form";
import {UserInfoComponent} from "@/components/user-info-component/UserInfoComponent";
import Link from "next/link";

export const HeaderComponent = async () => {
    return (
        <div className="header">
            <Link href={"/"}><h3 className={"logo-name"}>MOVIE</h3></Link>
            <Form action={'/'} className={"header-form"}>
                <input placeholder="movie name" name={"query"}/>
                <button>search</button>
            </Form>
            <UserInfoComponent/>
        </div>
    );
}