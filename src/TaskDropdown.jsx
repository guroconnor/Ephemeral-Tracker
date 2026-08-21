import * as React from "react";
import { DropdownMenu } from "radix-ui";
import "./index.css"
import {
	HamburgerMenuIcon,
	DotFilledIcon,
	CheckIcon,
	ChevronRightIcon,
} from "@radix-ui/react-icons";

import Todo from "./Todo.jsx";
import TaskSubsection from './TaskSubsection.jsx'


function DropDownMenu()
{


    const [bookmarksChecked, setBookmarksChecked] = React.useState(true);
	const [urlsChecked, setUrlsChecked] = React.useState(false);                /* prolly remove this stuff */


	const [unlistedCheckBoxArr, setUnlistedCheckBox] = React.useState([]);

	const [taskSubsectionArr, setTaskSubsectionArr] = React.useState([]);


	
	const[dummyArr,setDummyNum] = React.useState(0);

	
	
	let dumbVal = React.useRef(0);

	const taskId = React.useRef(0);

	const SubsectionId = React.useRef(1);




    function CreateNewUnorderedTask()
    {
        /* setUnlistedCheckBox(prev => [...prev, { id: taskId.current++} ] ); /* ...prev is previous state next argument is addition to that state so sort of of orgininal array + new element = new array.  Id can be anything just a keyword to later use in the jsx below */

		 const placeHolderIdArray = unlistedCheckBoxArr;
		
		placeHolderIdArray.push(taskId.current++);

		setUnlistedCheckBox(placeHolderIdArray);

		console.log("Task ID: " + taskId); 

		setDummyNum(dumbVal.current += 1);

		
    }




	
    function CreateNewTaskSubsection()
    {
       
		 const placeHolderIdArray = taskSubsectionArr;
		
		placeHolderIdArray.push(SubsectionId.current++);

		setUnlistedCheckBox(placeHolderIdArray);

		console.log("Subsection ID: "+SubsectionId); 

		setDummyNum(dumbVal.current += 1);

		
    }



	let unlistedCheckboxList = unlistedCheckBoxArr.map(id => <Todo key = {id}></Todo>);

	let taskSubsectionList = taskSubsectionArr.map(id => <TaskSubsection key = {id}></TaskSubsection>);



	


    return (


			

	

            <form className="dropDownContainer">

        	<DropdownMenu.Root>
			<DropdownMenu.Trigger asChild>
				<button className="IconButton" aria-label="Customise options">
					<HamburgerMenuIcon />
				</button>
			</DropdownMenu.Trigger>

			<DropdownMenu.Portal>
				<DropdownMenu.Content className="DropdownMenuContent" sideOffset={5}>




					<DropdownMenu.Item className="DropdownMenuItem" onClick = {CreateNewUnorderedTask}>
						New Unordered Task <div className="RightSlot">⌘+T</div>	
					</DropdownMenu.Item>  






					<DropdownMenu.Item className="DropdownMenuItem" onClick = {CreateNewTaskSubsection}>
						New Task Subsection <div className="RightSlot">⌘+N</div>
					</DropdownMenu.Item>
				
					
					<DropdownMenu.Sub>
						<DropdownMenu.SubTrigger className="DropdownMenuSubTrigger">
							More Tools
							<div className="RightSlot">
								<ChevronRightIcon />
							</div>
						</DropdownMenu.SubTrigger>
						<DropdownMenu.Portal>
							<DropdownMenu.SubContent
								className="DropdownMenuSubContent"
								sideOffset={2}
								alignOffset={-5}
							>
								<DropdownMenu.Item className="DropdownMenuItem">
									Save Page As… <div className="RightSlot">⌘+S</div>
								</DropdownMenu.Item>
								<DropdownMenu.Item className="DropdownMenuItem">
									Create Shortcut…
								</DropdownMenu.Item>
								<DropdownMenu.Item className="DropdownMenuItem">
									Name Window…
								</DropdownMenu.Item>
								<DropdownMenu.Separator className="DropdownMenu.Separator" />
								<DropdownMenu.Item className="DropdownMenuItem">
									Developer Tools
								</DropdownMenu.Item>
							</DropdownMenu.SubContent>
						</DropdownMenu.Portal>
					</DropdownMenu.Sub>

					<DropdownMenu.Separator className="DropdownMenuSeparator" />

					<DropdownMenu.CheckboxItem
						className="DropdownMenuCheckboxItem"
						checked={bookmarksChecked}
						onCheckedChange={setBookmarksChecked}
					>
						<DropdownMenu.ItemIndicator className="DropdownMenuItemIndicator">
							<CheckIcon />
						</DropdownMenu.ItemIndicator>
						Show Bookmarks <div className="RightSlot">⌘+B</div>
					</DropdownMenu.CheckboxItem>
					<DropdownMenu.CheckboxItem
						className="DropdownMenuCheckboxItem"
						checked={urlsChecked}
						onCheckedChange={setUrlsChecked}
					>
						<DropdownMenu.ItemIndicator className="DropdownMenuItemIndicator">
							<CheckIcon />
						</DropdownMenu.ItemIndicator>
						Show Full URLs
					</DropdownMenu.CheckboxItem>

					<DropdownMenu.Separator className="DropdownMenuSeparator" />

					

					<DropdownMenu.Arrow className="DropdownMenuArrow" />
				</DropdownMenu.Content>
			</DropdownMenu.Portal>
		</DropdownMenu.Root>


		<div>{taskSubsectionList}</div>

		<div> {unlistedCheckboxList}</div>


		

      </form>


        

    )
}


export default DropDownMenu