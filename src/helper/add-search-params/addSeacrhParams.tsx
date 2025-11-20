'use client'

import {useRouter, useSearchParams} from "next/navigation";
export type Props =  {
    key: string,
    value: string,
}


export const AddSearchParams = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const setSearchParams = ({key, value}: Props) => {
        const params = new URLSearchParams(searchParams.toString());
        console.log(key);
        params.set(key, value)
        router.push(`?${params.toString()}`);
    };

    return {setSearchParams};
};
