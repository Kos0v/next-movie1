"use server"
import Link from "next/link";
import {SearchParams} from "next/dist/server/request/search-params";

type Props = {
    searchParams: Promise<SearchParams>;
}
export const Pagination = async ({searchParams}: Props) => {
    const params = await  searchParams;

    const page = Number(params.page) || 1;
    console.log(params.page);
    const prevPage = page > 1 ? page - 1 : 1;
    const nextPage = page + 1;

    const prevQuery = { ...params, page: prevPage.toString() };
    const nextQuery = { ...params, page: nextPage.toString() };

    return (
        <div className={"pagination"}>
            {page > 1 ? (
                <Link href={{pathname: "/", query:prevQuery}}>
                    <div>
                        ← prev
                    </div>
                </Link>
            ) : (
                <div style={{opacity: 0.5}} className={"pagination"}>← prev</div>
            )}

            <Link href={{pathname: "/", query:nextQuery}}>
                <div className={"pagination"}>next →</div>
            </Link>


        </div>
    );
};
