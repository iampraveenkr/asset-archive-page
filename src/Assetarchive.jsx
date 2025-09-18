import { useState, useEffect } from "react";
import "./index.css";
import {
  Space,
  Button,
  Typography,
  Tabs,
  Radio,
  Table,
  Tag,
  Avatar
} from "antd";
import FilterComponent from "./filter.js";
import listView from "./list.png";
import reportView from "./report.png";
import returnIcon from "./Return.png";
import complaintIcon from "./complaint.png";
const { Title } = Typography;
const { TabPane } = Tabs;

function AssetHub() {
  const [activeRadioTab, setActiveRadioTab] = useState("orgAssets"); // Separate state for the active radio tab
  const [activeTab, setActiveTab] = useState("tangibleTab"); // Separate state for the active tab
  const [intangibleCategories, setIntangibleCategories] = useState([]);
  const [tangibleCategories, setTangibleCategories] = useState([]); // State to store the categories for the "Tangible" tab
  const [tableData, setTableData] = useState([]); // State to store table data
  const [activeCategory, setActiveCategory] = useState(null); // State to store the active category
  const [tableColumns, setTableColumns] = useState([]); // State to store table columns
  const [totalCount, setTotalCount] = useState(0); // State to store total count of items
  const [currentPage, setCurrentPage] = useState(1); // State to store current page number
  const [searchQuery, setSearchQuery] = useState('');
  const [tangibleSearchQuery, setTangibleSearchQuery] = useState('');
  const [page,setPage]=useState(1)
  const [loading, setLoading] = useState(false);
  const [searchTimeout, setSearchTimeout] = useState(null);
  const [tangibleApiResponse, setTangibleApiResponse] = useState(null);
  const [rawTangibleApiResponse, setRawTangibleApiResponse] = useState(null);
  const [activeCategoryTangible, setActiveCategoryTangible] = useState(null);
  const [isSetCategory, setIsSetCategory] = useState(false);
  const [onLoadTangibleCategory, setOnLoadTangibleCategory] = useState(null);
  // const handleTabChange = (tabKey) => {
  //   setActiveTab(tabKey);
  // };
  const [originalTangibleApiResponse, setOriginalTangibleApiResponse] = useState([]);
  const [myAssetsInstanceId, setmyAssetsInstanceId] = useState(null); 
  
  const handleAdditionOnClick = (typeOfAddition) => {
    if(typeOfAddition === "TangibleAsset"){
    console.log("Type of addition",typeOfAddition);
    } else if (typeOfAddition === "IntangibleAsset"){
      console.log("Type of addition",typeOfAddition);
    } else if(typeOfAddition === "TangibleCategory"){
      console.log("Type of addition",typeOfAddition);
    } else if(typeOfAddition === "IntangibleCategory"){
      console.log("Type of addition",typeOfAddition);
    }
  };

  //handle the assigned OnClick event here - map to kf

  const handleAssetRequestClick = (record) => {
  //kf page
    console.log("Record",record.AssetName);
    //setIsPopupVisible(true);
  };

//handle row clicks

const handleRowClick = (record) => {
  const { _id } = record;
    console.log("Record id", record);
    console.log(record[myAssetsInstanceId]);
  };



  // Placeholder values for undefined variables
  const itemsPerPage = 5;
  // Function to handle radio button change
  const handleRadioChange = (e) => {
    
    if(e.target.value !== "reportView"){
      setActiveRadioTab(e.target.value);
    }

    // if(
    //   e.target.value === "orgAssets"
    // ){
    //   fetchOrgAssets(1);
    //   setCurrentPage(1);
    // }
  };
//search delay
const searchDelay = 500; 
  const handleSearch = (query) => {
    console.log('Search from filter:', query);
    setSearchQuery(query);
    setPage(1);
    setLoading(true);
  //console.log("Query",query);
    if (searchTimeout) {
      clearTimeout(searchTimeout);
    }
  
    setSearchTimeout(
      setTimeout(() => {
        if(activeRadioTab === "teamAssets"){
          fetchTeamAssets(1,query);
        }else if(activeRadioTab === "myAssets"){
          fetchMyAssetsData(1, query);
        } else if(activeRadioTab === "orgAssets"){
          fetchOrgAssets(1, query);
        }
        
      }, searchDelay)
    );
  };


  // Function to format the date string to "DD Month YYYY" format
  const formatDate = (dateString) => {
    if (!dateString) return ""; // Handle empty date strings
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  //Handle Action OnClick
  const handleActionOnClick = (record) => {
    console.log("Hi",record);

    //configure here for kf pop up
  };

  //render employee name

  const renderEmployeeName = (employeeData) => {
    if (employeeData && employeeData.Name) {
      let nameData = String(employeeData.Name);
      return (
        <Space size={[0, 10]} wrap>
          <Tag
            style={{
              padding: "2px 8px",
              fontSize: "14px",
              borderRadius: "20px",
              border: "2px solid #668AC4",
              backgroundColor: "White",
            }}
          >
            <Avatar
              size={20}
              style={{ marginRight: "8px", backgroundColor: "#c8c8f7" }}
            >
              {nameData.charAt(0).toUpperCase()}
            </Avatar>
            {nameData}
          </Tag>
        </Space>
      );
    } else {
      // Handle the case where employeeData or employeeData.Name is undefined
      return(
        <Space
        style={{
          padding: "8px 8px",
          //fontSize: "14px",
          //borderRadius: "20px",
         // backgroundColor: "#fafafa",
        }}
        >
          {"-"}
        </Space>
      ); // You can return null or an alternative representation in this case
    }
  };


//Org assets
const fetchOrgAssets = async (currentPage, query) => {
  console.log("Current search", query);
  if (query) {
    console.log('Search query from filter : ' + query);
    setSearchQuery(query);
  } else {
    console.log('No Search query from filter');
  }
  const queryString = query ? `&q=${query}` : '';

  if (currentPage === undefined) {
    currentPage = 1;
  }
  console.log("Page", currentPage);
  setCurrentPage(currentPage);

  try {
    const [response, countResponse] = await Promise.all([
      fetch(
        `https://development-appdeveloper.kissflow.com/form-report/2/Ac5zRHRLPMys/Tangible_Asset_Master_A01/Asset_Archive_Manager_A00?_application_id=IT_Asset_Management_System_A00&page_number=${currentPage}&page_size=${itemsPerPage}${queryString}`,
        {
          method: "GET",
          headers: new Headers({
            "X-Access-Key-Id": "Akd0ce21f9-a691-48a2-b662-13b088074886",
            "X-Access-Key-Secret":
              "KLIQwUYLXV5KR0lEzTx1eHVMQL1LUP02waaB9A2x48jwxUuFqc5gw3gWqEr66gABLT4uxC3aweTuCKCrVdlzg",
          }),
        }
      ),
      fetch(
        `https://development-appdeveloper.kissflow.com/form-report/2/Ac5zRHRLPMys/Tangible_Asset_Master_A01/Asset_Archive_Manager_A00/count?_application_id=IT_Asset_Management_System_A00&page_number=${currentPage}&page_size=${itemsPerPage}${queryString}`,
        {
          method: "GET",
          headers: new Headers({
            "X-Access-Key-Id": "Akd0ce21f9-a691-48a2-b662-13b088074886",
            "X-Access-Key-Secret":
              "KLIQwUYLXV5KR0lEzTx1eHVMQL1LUP02waaB9A2x48jwxUuFqc5gw3gWqEr66gABLT4uxC3aweTuCKCrVdlzg",
          }),
        }
      ),
    ]);
    setLoading(false);

      const data = await response.json();
        const dynamicColumns = [
          {
            title: "Asset Name",
            dataIndex: data.Columns.find(
              (col) => col.FieldId === "Asset_Name_1"
            )?.Id,
            key: "assetName",
            width: 200,

          },
          {
            title: "Assigned to",
            dataIndex: data.Columns.find(
              (col) => col.FieldId === "Assigned_to_1"
            )?.Id,
            key: "responsible",
            //render as paragraph to wrap text
            width: 180,
            
            render: (employeeData, record) => renderEmployeeName(employeeData),

          },
          {
            title: "Asset ID",
            dataIndex: data.Columns.find(
              (col) => col.FieldId === "Asset_ID_1"
            )?.Id,
            key: "assetId",
            width: 110,

          },
          {
            title: "Serial Number",
            dataIndex: data.Columns.find(
              (col) => col.FieldId === "Serial_Number_1"
            )?.Id,
            key: "serialNumber",
            width: 200,

          },
          {
            title: "Asset Value",
            dataIndex: data.Columns.find(
              (col) => col.FieldId === "Purchased_Price_1"
            )?.Id,
            key: "Purchased_Price_1",
            width: 140,
            render: (text) => (
              <span>
                {text ? `${text.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,')} Rupees` : ''}
              </span>
            ),

          },
          {
            title: "Asset Specifications",
            dataIndex: data.Columns.find(
              (col) => col.FieldId === "Description_1"
            )?.Id,
            key: "Description_1",
            width: 320,

          },
          {
            title: "Assigned on",
            dataIndex: data.Columns.find(
              (col) => col.FieldId === "Assigned_On_1"
            )?.Id,
            key: "Assigned_On_1",
            render: (text) => formatDate(text),
            width: 150,

          },
          
        ];
      setTableColumns(dynamicColumns);
      setTableData(data.Data);
   

    if (countResponse.ok) {
      const data = await countResponse.json();
      console.log("Count", data);
      setTotalCount(data.Count);
    } else {
      console.error("Failed to fetch data");
    }
  } catch (error) {
    console.error("Error:", error);
  }
};

//Team Assets

const fetchTeamAssets = async (currentPage, query) => {
  console.log("Current search", query);
  if (query) {
    console.log('Search query from filter : ' + query);
    setSearchQuery(query);
  } else {
    console.log('No Search query from filter');
  }
  const queryString = query ? `&q=${query}` : '';

  if (currentPage === undefined) {
    currentPage = 1;
  }
  console.log("Page", currentPage);

  try {
    const [response, countResponse] = await Promise.all([
      fetch(
        `https://development-appdeveloper.kissflow.com/form-report/2/Ac5zRHRLPMys/Tangible_Asset_Master_A01/Asset_Archive_Team_Assets_A00?_application_id=IT_Asset_Management_System_A00&page_number=${currentPage}&page_size=${itemsPerPage}${queryString}`,
        // `https://development-appdeveloper.kissflow.com/form-report/2/Ac5zRHRLPMys/Tangible_Asset_Master_A01/Asset_Archive_A00?_application_id=IT_Asset_Management_System_A00&page_number=${currentPage}&page_size=${itemsPerPage}${queryString}`,
        {
          method: "GET",
          headers: new Headers({
            "X-Access-Key-Id": "Akd0ce21f9-a691-48a2-b662-13b088074886",
            "X-Access-Key-Secret":
              "KLIQwUYLXV5KR0lEzTx1eHVMQL1LUP02waaB9A2x48jwxUuFqc5gw3gWqEr66gABLT4uxC3aweTuCKCrVdlzg",
          }),
        }
      ),
      fetch(
        `https://development-appdeveloper.kissflow.com/form-report/2/Ac5zRHRLPMys/Tangible_Asset_Master_A01/Asset_Archive_Team_Assets_A00/count?_application_id=IT_Asset_Management_System_A00&page_number=${currentPage}&page_size=${itemsPerPage}${queryString}`,
        // `https://development-appdeveloper.kissflow.com/form-report/2/Ac5zRHRLPMys/Tangible_Asset_Master_A01/Asset_Archive_A00/count?_application_id=IT_Asset_Management_System_A00&${queryString}`,
        {
          method: "GET",
          headers: new Headers({
            "X-Access-Key-Id": "Akd0ce21f9-a691-48a2-b662-13b088074886",
            "X-Access-Key-Secret":
              "KLIQwUYLXV5KR0lEzTx1eHVMQL1LUP02waaB9A2x48jwxUuFqc5gw3gWqEr66gABLT4uxC3aweTuCKCrVdlzg",
          }),
        }
      ),
    ]);

    setLoading(false);

    
      const data = await response.json();
        const dynamicColumns = [
          {
            title: "Asset Name",
            dataIndex: data.Columns.find(
              (col) => col.FieldId === "Asset_Name_1"
            )?.Id,
            key: "assetName",
            width: 200,

          },
          {
            title: "Assigned to",
            dataIndex: data.Columns.find(
              (col) => col.FieldId === "Assigned_to_1"
            )?.Id,
            key: "responsible",
            //render as paragraph to wrap text
            width: 180,
            
            render: (employeeData, record) => renderEmployeeName(employeeData),

          },
          {
            title: "Asset ID",
            dataIndex: data.Columns.find(
              (col) => col.FieldId === "Asset_ID_1"
            )?.Id,
            key: "assetId",
            width: 110,

          },
          {
            title: "Serial Number",
            dataIndex: data.Columns.find(
              (col) => col.FieldId === "Serial_Number_1"
            )?.Id,
            key: "serialNumber",
            width: 200,

          },
          {
            title: "Asset Value",
            dataIndex: data.Columns.find(
              (col) => col.FieldId === "Purchased_Price_1"
            )?.Id,
            key: "Purchased_Price_1",
            width: 140,
            render: (text) => (
              <span>
                {text ? `${text.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,')} Rupees` : ''}
              </span>
            ),

          },
          {
            title: "Asset Specifications",
            dataIndex: data.Columns.find(
              (col) => col.FieldId === "Description_1"
            )?.Id,
            key: "Description_1",
            width: 320,

          },
          {
            title: "Assigned on",
            dataIndex: data.Columns.find(
              (col) => col.FieldId === "Assigned_On_1"
            )?.Id,
            key: "Assigned_On_1",
            render: (text) => formatDate(text),
            width: 150,

          },
          
        ];
      setTableColumns(dynamicColumns);
      setTableData(data.Data);
   

    if (countResponse.ok) {
      const data = await countResponse.json();
      console.log("Count", data);
      setTotalCount(data.Count);
    } else {
      console.error("Failed to fetch data");
    }
  } catch (error) {
    console.error("Error:", error);
  }
};
 
//My Assets
 
const fetchMyAssetsData = async (currentPage, query) => {
  console.log("Current search", query);
  if (query) {
    console.log('Search query from filter : ' + query);
    setSearchQuery(query);
  } else {
    console.log('No Search query from filter');
  }
  const queryString = query ? `&q=${query}` : '';

  if (currentPage === undefined) {
    currentPage = 1;
  }
  console.log("Page", currentPage);

  try {
    const [response, countResponse] = await Promise.all([
      fetch(
        `https://development-appdeveloper.kissflow.com/form-report/2/Ac5zRHRLPMys/Tangible_Asset_Master_A01/Asset_Archive_A00?_application_id=IT_Asset_Management_System_A00&page_number=${currentPage}&page_size=${itemsPerPage}${queryString}`,
        {
          method: "GET",
          headers: new Headers({
            "X-Access-Key-Id": "Akd0ce21f9-a691-48a2-b662-13b088074886",
            "X-Access-Key-Secret":
              "KLIQwUYLXV5KR0lEzTx1eHVMQL1LUP02waaB9A2x48jwxUuFqc5gw3gWqEr66gABLT4uxC3aweTuCKCrVdlzg",
          }),
        }
      ),
      fetch(
        `https://development-appdeveloper.kissflow.com/form-report/2/Ac5zRHRLPMys/Tangible_Asset_Master_A01/Asset_Archive_A00/count?_application_id=IT_Asset_Management_System_A00&${queryString}`,
        {
          method: "GET",
          headers: new Headers({
            "X-Access-Key-Id": "Akd0ce21f9-a691-48a2-b662-13b088074886",
            "X-Access-Key-Secret":
              "KLIQwUYLXV5KR0lEzTx1eHVMQL1LUP02waaB9A2x48jwxUuFqc5gw3gWqEr66gABLT4uxC3aweTuCKCrVdlzg",
          }),
        }
      ),
    ]);

    setLoading(false);

    if (response.ok) {
      const data = await response.json();
        const dynamicColumns = [
          {
            title: "Asset Name",
            dataIndex: data.Columns.find(
              (col) => col.FieldId === "Asset_Name_1"
            )?.Id,
            key: "assetName",
            width: 200,

          },
          {
            title: "Assigned to",
            dataIndex: data.Columns.find(
              (col) => col.FieldId === "Assigned_to_1"
            )?.Id,
            key: "responsible",
            //render as paragraph to wrap text
            width: 200,
            render: (employeeData, record) => renderEmployeeName(employeeData),

          },
          {
            title: "Asset ID",
            dataIndex: data.Columns.find(
              (col) => col.FieldId === "Asset_ID_1"
            )?.Id,
            key: "assetId",
            width: 110,

          },
          {
            title: "Serial Number",
            dataIndex: data.Columns.find(
              (col) => col.FieldId === "Serial_Number_1"
            )?.Id,
            key: "serialNumber",
            width: 200,

          },
          {
            title: "Asset Value",
            dataIndex: data.Columns.find(
              (col) => col.FieldId === "Purchased_Price_1"
            )?.Id,
            key: "Purchased_Price_1",
            width: 140,
            render: (text) => (
              <span>
                {text ? `${text.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,')} Rupees` : ''}
              </span>
            ),

          },
          {
            title: "Asset Specifications",
            dataIndex: data.Columns.find(
              (col) => col.FieldId === "Description_1"
            )?.Id,
            key: "Description_1",
            width: 320,

          },
          {
            title: "Assigned on",
            dataIndex: data.Columns.find(
              (col) => col.FieldId === "Assigned_On_1"
            )?.Id,
            key: "Assigned_On_1",
            render: (text) => formatDate(text),
            width: 200,

          },
          {
            title: "Actions",
            key: 'action',
            fixed: 'right',
    render: (_, record) => (
      <Space size="middle">
        <img
                  src={returnIcon}
                  alt="Image"
                  onClick={() => {handleActionOnClick(record)}}
                  style={{
                    width: "24px",
                    height: "24px",
                    cursor: "pointer",
                    alignItems: "center",
                    alignContent: "center",
                    align: "center",
                  }}
                />
                 <img
                  src={complaintIcon}
                  alt="Image"
                  onClick={() => {handleActionOnClick(record)}}
                  style={{
                    width: "24px",
                    height: "24px",
                    cursor: "pointer",
                    alignItems: "center",
                    alignContent: "center",
                    align: "center",
                  }}
                />
      </Space>
    ),
            width:120
          }
        ];
      setTableColumns(dynamicColumns);
      setTableData(data.Data);
    }

    if (countResponse.ok) {
      const data = await countResponse.json();
      console.log("Count", data);
      setTotalCount(data.Count);
    } else {
      console.error("Failed to fetch data");
    }
  } catch (error) {
    console.error("Error:", error);
  }
};


  const renderShowTotal = (total, range) => {
    return `Showing ${range[0]} to ${range[1]} out of ${total} entries`;
  };

//handle page change
  const handlePageChange = (newPage) => {
    console.log("Page changed to:", newPage);
    //if newPage is null
    if(activeRadioTab === "teamAssets"){
      if(newPage === undefined){
        fetchTeamAssets(1);
    } else if (newPage !== currentPage) {
        setCurrentPage(newPage);
       // fetchMyAssetsData(activeCategory,newPage,searchQuery);
       fetchTeamAssets(newPage);
      }
    } else if (activeRadioTab === "myAssets"){
      if(newPage === undefined){
        //setCurrentPage(newPage);
      setSearchQuery(null)
      fetchMyAssetsData(1);
        console.log("Check qr",searchQuery);
    } else if (newPage !== currentPage) {
        setCurrentPage(newPage);
        fetchMyAssetsData(newPage);
      } 
    } 
    else if (activeRadioTab === "orgAssets"){
      if(newPage === undefined){
        //setCurrentPage(newPage);
      setSearchQuery(null)
      fetchOrgAssets(1);
        console.log("Check qr",searchQuery);
    } else if (newPage !== currentPage) {
        setCurrentPage(newPage);
        fetchOrgAssets(newPage);
      } 
    } 
  };
 
  // Make API call when activeRadioTab is "teamAssets" and activeTab is "intangibleTab"
  useEffect(() => {
    
    if(
      activeRadioTab === "orgAssets"){   
        fetchOrgAssets();
        setSearchQuery("");
    }
   
    if (activeRadioTab === "teamAssets") {
      fetchTeamAssets();
      setSearchQuery("");
    }
    if (activeRadioTab === "myAssets") {
      fetchMyAssetsData();
      setSearchQuery("");
    }
  
  }, [activeRadioTab]);


  return (
    <div>
      <Space
        direction="vertical"
        size="middle"
        style={{
          display: "flex",
        }}
      >
        <div>
          <Title
            className="clsTitle"
            level={4}
            style={{ float: "left", marginBottom: "20px", marginTop: "5px" }}
          >
            Asset Archive
          </Title>
          <div
            className="clsTitle"
            level={4}
            style={{
              float: "right",
              marginBottom: "20px",
              marginTop: "5px",
              marginRight: "22px",
            }}
          >
            <Radio.Group
              value={"listView"}
              onChange={handleRadioChange}
              style={{ marginBottom: "1px", height:"30px" }}
            >
              <Radio.Button value="listView">
                <img
                  src={listView}
                  alt="Image"
                  style={{
                    width: "16px",
                    height: "13.33px",
                    cursor: "pointer",
                    alignItems: "center",
                    alignContent: "center",
                    marginTop: "11px",
                    align: "center",
                  }}
                />
              </Radio.Button>
              <Radio.Button className="radioFont" value="reportView">
                <img
                  src={reportView}
                  alt="Image"
                  style={{
                    width: "16px",
                    height: "16px",
                    cursor: "pointer",
                    alignItems: "center",
                    alignContent: "center",
                    marginTop: "8px",
                  }}
                />
              </Radio.Button>
            </Radio.Group>
          </div>
        </div>

        <div className="clsModeRow" style={{ backgroundColor: "#F5F7FA" }}>
          <div className="clsHomeRowLeft">
            <Radio.Group
              value={activeRadioTab}
              onChange={handleRadioChange}
              style={{ marginBottom: "1px" }}
            >
               <Radio.Button className="radioFont" value="orgAssets">
                Organisation Assets
              </Radio.Button>
              <Radio.Button className="radioFont" value="teamAssets">
                Team Assets
              </Radio.Button>
              <Radio.Button className="radioFont" value="myAssets">
                My Assets
              </Radio.Button>
            </Radio.Group>
          </div>

          <div className="clsHomeRowRight">
            {activeRadioTab === "myAssets" ? (
              <Button
                type="primary"
                className="buttonFont"
                style={{ marginRight: "22px", fontWeight: 600 }}
                onClick={() => handleAdditionOnClick("TangibleAsset")}
              >
                + Request Asset
              </Button>
            ) : null}
          </div>
        </div>
      </Space>
      <div
        style={{
          backgroundColor: "white",
          marginTop: "22px",
          padding: "1px",
          borderRadius: "4px",
          marginLeft: "22px",
          marginRight: "22px",
        }}
      >
        {(activeRadioTab === "teamAssets" ||
          activeRadioTab === "myAssets" || activeRadioTab ==="orgAssets") &&
        (activeTab === "tangibleTab" || activeTab === "intangibleTab") ? (
          <Space
            direction="vertical"
            size="middle"
            style={{
              padding: "10px",
              display: "flex",
              borderRadius: "4px",
              boxShadow:
                "1px -1px 1px #d9d9d9, -1px 0px 1px #d9d9d9, -1px 1px 1px #d9d9d9",
            }}
          >
            
            <div className="clsHomeRowRightSearch">
                        <FilterComponent
                          filterText={searchQuery}
                        
                          onFilter={(e) => handleSearch(e.target.value)}
                        />
                      </div>
            {
              <Table
                style={{
                  width: "100%",
                  overflowX: "auto",
                }}
                scroll={{ x: "max-content" }} // Enable horizontal scrolling
                columns={tableColumns}
                dataSource={
                  tableData
                }
              //rowClassName={ activeRadioTab === "teamAssets" ? "table-row-clickable": null}
              // Define an onClick event handler for the entire row
              // onRow={(record) => ({
              // onClick: () => handleRowClick(record),
              //      })}
           
                pagination={{
                  total: totalCount,
                  pageSize: itemsPerPage,
                  onChange: handlePageChange,
                  //showSizeChanger: true,
                  current: currentPage,
                  showTotal: (total, range) => renderShowTotal(total, range),
                }}
              />
              //)
            }
          </Space>
        ) : null}
      </div>
    </div>
  );
}
export default AssetHub;
