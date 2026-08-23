/**
* WordPress dependencies
*/
import { __ } from '@wordpress/i18n';
import { useState, useEffect } from '@wordpress/element';
import apiFetch from '@wordpress/api-fetch';
import { addQueryArgs } from '@wordpress/url';

const useFetchData = ( queryArg ) => {
    const [ fetchData, setFetchData ] = useState([]);

    useEffect(() => {

        const fetchDta = () => {
            var query = addQueryArgs( '/htmega/v1/products', queryArg );
		    apiFetch( { path: query } ).then( data => setFetchData( data ) );
        };

        fetchDta();

        return () => fetchDta();
    }, [queryArg]);

    return fetchData;


}
export default useFetchData;