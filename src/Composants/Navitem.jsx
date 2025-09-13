import React from 'react';
import { Link } from 'react-router';

function Navitem(props) {
    return (
        <div >
            <Link to={props.item} > { props.item } </Link>
        </div>
    );
}

export default Navitem;