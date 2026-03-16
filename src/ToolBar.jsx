import AlertButton from "./AlertButton"

const ToolBar = () =>  {

    return (
        <div className="toolbar" style={{ display: 'flex', gap: '10px', padding: '20px' }}>
            <AlertButton message={"Upload button used!"} children={"Upload"} />
            <AlertButton message={"Play button used!"} children={"Play"} /> 
            <AlertButton message={"Setting button used!"} children={"Settings"} /> 
            <AlertButton message={"Test button used!"} children= {"Test Button"}/>
        </div>
        
    )

}

export default ToolBar;