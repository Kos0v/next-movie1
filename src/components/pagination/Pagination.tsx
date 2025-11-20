'use client'
import {slowScroll} from "@/helper/slow-scroll/slowScroll";
import {useSearchParams} from "next/navigation";
import {AddSearchParams} from "@/helper/add-search-params/addSeacrhParams";


export const Pagination = () => {
    const searchParams = useSearchParams();
    const {setSearchParams} = AddSearchParams()
    const prevPageHandler = () => {
        const page = searchParams.get("page") || 1;
        if (page) {
            console.log(page);
            let newPage = +page
            if (newPage < 2) {
                newPage = 2
            }
            ;
            setSearchParams({key: 'page', value: (newPage - 1).toString()})
        }
        slowScroll()
    }
    const nextPageHandler = () => {
        const page = searchParams.get("page");
        if (page && +page) {
            const newPage = +page
            setSearchParams({key: 'page', value: (newPage + 1).toString()})
        }
        slowScroll()
    }


    return (
        <div className={"pagination"}>
            <button onClick={prevPageHandler}>previous page</button>
            <button onClick={nextPageHandler}>next page</button>
        </div>
    );
};
