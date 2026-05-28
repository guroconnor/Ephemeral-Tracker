import * as Checkbox from '@radix-ui/react-checkbox';
import { CheckIcon } from "@radix-ui/react-icons";
import "./index.css"

import { useState } from 'react';







function CheckBox()
{
    /* when checkbox is added to the array it is by default checked?
    /* issue to note: the first component of this type that is added has a very large click area */

    const[isChecked,setCheck] = useState(false);  /* later need to set default value dependant on previous info */


    
    function HandleSubmit() {

        if(isChecked) {
            setCheck(false)
        }

        else
            setCheck(true)
    }

    return(

    <div className = 'checkBoxContainer'>

    <div className = "todoBox">

        <div style={{ display: "flex", alignItems: "center" }}>
        <Checkbox.Root className="CheckboxRoot" defaultChecked id="c1"
        onCheckedChange={HandleSubmit} >
		    <Checkbox.Indicator className="CheckboxIndicator">
			    <CheckIcon />
		    </Checkbox.Indicator>
		</Checkbox.Root>
		<label className="Label" htmlFor="c1">
        lots of words yuh yuh yuh words and such
		</label>
        </div>

    </div>

    </div>

    
)


}

export default CheckBox