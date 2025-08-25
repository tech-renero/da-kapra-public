"use client";
import {Button} from "../ui/button";
import Appear from "../Custom/Appear";
import Dropdown from "../Custom/dropdown";
import Product from "../Custom/product";

export default function Demo() {
    const categories = [
        {value: "All", label: "All"},
        {value: "fabrics", label: "Fabrics"},
        {value: "ready_garments", label: "Ready Garments"},
        {value: "Accessories_Trims", label: "Accessories & Trims"},
        {value: "Printing_Embroidery", label: "Printing & Embriodery"},
        {value: "Packaging_Labels", label: "Packaging & Labels"},
        {value: "Sustainability", label: "Sustainability"},
        {value: "Services", label: "Services"},
        {value: "Others", label: "Others"},
    ];
    const locations = [
        {value: "All", label: "All"},
        {value: "Delhi", label: "Delhi"},
        {value: "Mumbai", label: "Mumbai"},
        {value: "Bangalore", label: "Bangalore"},
        {value: "Chennai", label: "Chennai"},
        {value: "Kolkata", label: "Kolkata"},
        {value: "Hyderabad", label: "Hyderabad"},
        {value: "Pune", label: "Pune"},
        {value: "Ahmedabad", label: "Ahmedabad"},
        {value: "Surat", label: "Surat"},
        {value: "Jaipur", label: "Jaipur"},
        {value: "Lucknow", label: "Lucknow"},
        {value: "Kanpur", label: "Kanpur"},
        {value: "Nagpur", label: "Nagpur"},
        {value: "Indore", label: "Indore"},
        {value: "Thane", label: "Thane"},
        {value: "Bhopal", label: "Bhopal"},
        {value: "Visakhapatnam", label: "Visakhapatnam"},
        {value: "Pimpri-Chinchwad", label: "Pimpri-Chinchwad"},
        {value: "Patna", label: "Patna"},
        {value: "Vadodara", label: "Vadodara"},
        {value: "Ghaziabad", label: "Ghaziabad"},
        {value: "Ludhiana", label: "Ludhiana"},
        {value: "Agra", label: "Agra"},
        {value: "Nashik", label: "Nashik"},
        {value: "Faridabad", label: "Faridabad"},
        {value: "Meerut", label: "Meerut"},
        {value: "Rajkot", label: "Rajkot"},
        {value: "Kalyan-Dombivli", label: "Kalyan-Dombivli"},
        {value: "Vasai-Virar", label: "Vasai-Virar"},
        {value: "Varanasi", label: "Varanasi"},
        {value: "Srinagar", label: "Srinagar"},
        {value: "Aurangabad", label: "Aurangabad"},
        {value: "Dhanbad", label: "Dhanbad"},
        {value: "Amritsar", label: "Amritsar"},
        {value: "Navi Mumbai", label: "Navi Mumbai"},
        {value: "Allahabad", label: "Allahabad"},
        {value: "Ranchi", label: "Ranchi"},
        {value: "Howrah", label: "Howrah"},
        {value: "Coimbatore", label: "Coimbatore"},
        {value: "Jabalpur", label: "Jabalpur"},
        {value: "Gwalior", label: "Gwalior"},
        {value: "Vijayawada", label: "Vijayawada"},
        {value: "Jodhpur", label: "Jodhpur"},
        {value: "Madurai", label: "Madurai"},
        {value: "Raipur", label: "Raipur"},
        {value: "Kota", label: "Kota"},
        {value: "Guwahati", label: "Guwahati"},
        {value: "Chandigarh", label: "Chandigarh"},
        {value: "Solapur", label: "Solapur"},
        {value: "Hubli-Dharwad", label: "Hubli-Dharwad"},
        {value: "Bareilly", label: "Bareilly"},
        {value: "Mysore", label: "Mysore"},
        {value: "Tiruchirappalli", label: "Tiruchirappalli"},
        {value: "Gurgaon", label: "Gurgaon"},
        {value: "Aligarh", label: "Aligarh"},
        {value: "Jalandhar", label: "Jalandhar"},
        {value: "Bhubaneswar", label: "Bhubaneswar"},
        {value: "Salem", label: "Salem"},
        {value: "Mira-Bhayandar", label: "Mira-Bhayandar"},
        {value: "Warangal", label: "Warangal"},
        {value: "Thiruvananthapuram", label: "Thiruvananthapuram"},
        {value: "Bhiwandi", label: "Bhiwandi"},
        {value: "Saharanpur", label: "Saharanpur"},
        {value: "Guntur", label: "Guntur"},
        {value: "Bikaner", label: "Bikaner"},
        {value: "Amravati", label: "Amravati"},
        {value: "Noida", label: "Noida"},
        {value: "Jamshedpur", label: "Jamshedpur"},
        {value: "Bhilai", label: "Bhilai"},
        {value: "Cuttack", label: "Cuttack"},
        {value: "Firozabad", label: "Firozabad"},
        {value: "Kochi", label: "Kochi"},
        {value: "Bhavnagar", label: "Bhavnagar"},
        {value: "Dehradun", label: "Dehradun"},
        {value: "Durgapur", label: "Durgapur"},
        {value: "Asansol", label: "Asansol"},
        {value: "Nanded", label: "Nanded"},
        {value: "Kolhapur", label: "Kolhapur"},
        {value: "Ajmer", label: "Ajmer"},
        {value: "Gulbarga", label: "Gulbarga"},
        {value: "Jamnagar", label: "Jamnagar"},
        {value: "Ujjain", label: "Ujjain"},
        {value: "Loni", label: "Loni"},
        {value: "Siliguri", label: "Siliguri"},
        {value: "Jhansi", label: "Jhansi"},
        {value: "Ulhasnagar", label: "Ulhasnagar"},
        {value: "Nellore", label: "Nellore"},
        {value: "Jammu", label: "Jammu"},
        {value: "Sangli-Miraj & Kupwad", label: "Sangli-Miraj & Kupwad"},
        {value: "Belgaum", label: "Belgaum"},
        {value: "Mangalore", label: "Mangalore"},
        {value: "Ambattur", label: "Ambattur"},
        {value: "Tirunelveli", label: "Tirunelveli"},
        {value: "Malegaon", label: "Malegaon"},
        {value: "Gaya", label: "Gaya"},
        {value: "Jalgaon", label: "Jalgaon"},
        {value: "Udaipur", label: "Udaipur"},
        {value: "Maheshtala", label: "Maheshtala"},
        {value: "Davanagere", label: "Davanagere"},
        {value: "Kozhikode", label: "Kozhikode"},
        {value: "Kurnool", label: "Kurnool"},
        {value: "Rajahmundry", label: "Rajahmundry"},
        {value: "Bardhaman", label: "Bardhaman"},
        {value: "Yamunanagar", label: "Yamunanagar"},
        {value: "Tirupati", label: "Tirupati"},
        {value: "Shimoga", label: "Shimoga"},
        {value: "Muzaffarnagar", label: "Muzaffarnagar"},
        {value: "Bhatpara", label: "Bhatpara"},
        {value: "Panihati", label: "Panihati"},
        {value: "Mathura", label: "Mathura"},
        {value: "Kollam", label: "Kollam"},
        {value: "Avadi", label: "Avadi"},
        {value: "Kadapa", label: "Kadapa"},
        {value: "Rampur", label: "Rampur"},
        {value: "Shahjahanpur", label: "Shahjahanpur"},
        {value: "Begusarai", label: "Begusarai"},
        {value: "Bhagalpur", label: "Bhagalpur"},
        {value: "Bagalkot", label: "Bagalkot"},
        {value: "Hapur", label: "Hapur"},
        {value: "Ratlam", label: "Ratlam"},
        {value: "Darbhanga", label: "Darbhanga"},
        {value: "Imphal", label: "Imphal"},
        {value: "Rohtak", label: "Rohtak"},
        {value: "Korba", label: "Korba"},
        {value: "Bhilwara", label: "Bhilwara"},
        {value: "Brahmapur", label: "Brahmapur"},
        {value: "Muzaffarpur", label: "Muzaffarpur"},
        {value: "Ahmednagar", label: "Ahmednagar"},
        {value: "Kakinada", label: "Kakinada"},
        {value: "Nizamabad", label: "Nizamabad"},
        {value: "Machilipatnam", label: "Machilipatnam"},
        {value: "Haldwani-cum-Kathgodam", label: "Haldwani-cum-Kathgodam"},
        {value: "Bally", label: "Bally"},
        {value: "Banda", label: "Banda"},
        {value: "Ozhukarai", label: "Ozhukarai"},
        {value: "North Dumdum", label: "North Dumdum"},
        {value: "Tiruvottiyur", label: "Tiruvottiyur"},
        {value: "Tenali", label: "Tenali"},
        {value: "Sambalpur", label: "Sambalpur"},
        {value: "Sitapur", label: "Sitapur"},
        {value: "Vizianagaram", label: "Vizianagaram"},
        {value: "Karimnagar", label: "Karimnagar"},
        {value: "Kharagpur", label: "Kharagpur"},
        {value: "Uluberia", label: "Uluberia"},
        {value: "Puducherry", label: "Puducherry"},
        {value: "Raichur", label: "Raichur"},
        {value: "Rampurhat", label: "Rampurhat"},
        {value: "Phusro", label: "Phusro"},
        {value: "Pali", label: "Pali"},
        {value: "Parbhani", label: "Parbhani"},
        {value: "Palghar", label: "Palghar"},
        {value: "Osmanabad", label: "Osmanabad"},
        {value: "Nadiad", label: "Nadiad"},
        {value: "Motihari", label: "Motihari"},
        {value: "Morena", label: "Morena"},
        {value: "Munger", label: "Munger"},
        {value: "Modinagar", label: "Modinagar"},
        {value: "Lakhimpur", label: "Lakhimpur"},
        {value: "Kulti", label: "Kulti"},
        {value: "Kishanganj", label: "Kishanganj"},
        {value: "Karawal Nagar", label: "Karawal Nagar"},
        {value: "Kanchrapara", label: "Kanchrapara"},
        {value: "Jalna", label: "Jalna"},
        {value: "Itanagar", label: "Itanagar"},
        {value: "Hugli-Chinsurah", label: "Hugli-Chinsurah"},
        {value: "Hindupur", label: "Hindupur"},
        {value: "Hazaribag", label: "Hazaribag"},
        {value: "Habra", label: "Habra"},
        {value: "Guntakal", label: "Guntakal"},
        {value: "Gandhidham", label: "Gandhidham"},
        {value: "Farrukhabad", label: "Farrukhabad"},
        {value: "Erode", label: "Erode"},
        {value: "Dindigul", label: "Dindigul"},
        {value: "Chittoor", label: "Chittoor"},
        {value: "Chirkunda", label: "Chirkunda"},
        {value: "Chinsurah-Mogra", label: "Chinsurah-Mogra"},
        {value: "Chatra", label: "Chatra"},
        {value: "Chandausi", label: "Chandausi"},
        {value: "Buxar", label: "Buxar"},
        {value: "Bulandshahr", label: "Bulandshahr"},
        {value: "Bongaigaon City", label: "Bongaigaon City"},
        {value: "Bokaro Steel City", label: "Bokaro Steel City"},
        {value: "Bongaon", label: "Bongaon"},
        {value: "Bhimavaram", label: "Bhimavaram"},
        {value: "Bettiah", label: "Bettiah"},
        {value: "Begumganj", label: "Begumganj"},
        {value: "Barasat", label: "Barasat"},
        {value: "Bankura", label: "Bankura"},
        {value: "Balurghat", label: "Balurghat"},
        {value: "Bally City", label: "Bally City"},
        {value: "Azamgarh", label: "Azamgarh"},
        {value: "Arrah", label: "Arrah"},
        {value: "Anantapur", label: "Anantapur"},
        {value: "Alwar", label: "Alwar"},
        {value: "Akola", label: "Akola"},
        {value: "Adoni", label: "Adoni"},
    ];

    const moq = [
        {value: "All", label: "All"},
        {value: "1-100", label: "1-100"},
        {value: "101-500", label: "101-500"},
        {value: "501-1000", label: "501-1000"},
        {value: "1001-5000", label: "1001-5000"},
        {value: "5001-10000", label: "5001-10000"},
        {value: "10000+", label: "10000+"},
    ];
    const turnaround = [
        {value: "All", label: "All"},
        {value: "1-7 days", label: "1-7 days"},
        {value: "8-15 days", label: "8-15 days"},
        {value: "16-30 days", label: "16-30 days"},
        {value: "30+ days", label: "30+ days"},
    ];
    return (
        <>
            <Appear>
                <div id="demo"
                     className="h-full w-full flex flex-col justify-center items-center px-2 py-10 lg:py-10 lg:px-20">
                    <div className="w-full h-full flex flex-col justify-center items-start gap-4">
                        <h3 className="text-4xl font-black outline-text">
                            Try out our <strong className="text-primary">Demo</strong>
                        </h3>
                        <p>
                            Discover manufacturers, mills, job-workers, and wholesalers across
                            India.
                            <br/>
                            Filter by specialization, region, MOQ, and turnaround.
                        </p>
                    </div>

                    <div
                        className="w-full flex-col lg:flex-row mt-4 mb-2 bg-gray-200 flex justify-start items-center lg:items-end p-4 rounded-lg gap-4 shadow-2xl">
                        <Dropdown
                            catagory="Specialization"
                            options={categories}
                            placeholder="Select from Category"
                            onChange={(val) => console.log("Selected:", val)}
                        />
                        <Dropdown
                            catagory="Region"
                            options={locations}
                            placeholder="Select or Search Location"
                            onChange={(val) => console.log("Selected:", val)}
                        />
                        <Dropdown
                            catagory="MOQ"
                            options={moq}
                            placeholder="Any"
                            onChange={(val) => console.log("Selected:", val)}
                        />
                        <Dropdown
                            catagory="Trunaround"
                            options={turnaround}
                            placeholder="Any"
                            onChange={(val) => console.log("Selected:", val)}
                        />
                        <Button
                            className="bg-primary text-white hover:bg-primary/90 rounded-full px-6 py-3 font-semibold">
                            Apply Filters
                        </Button>
                    </div>
                    <div
                        className="w-full flex-col lg:flex-row mt-4 mb-10 bg-gray-200 flex justify-start items-center lg:items-end p-4 rounded-lg gap-4 shadow-2xl">
                        <Product
                            label="Fabrics • Tiruppur"
                            title="Sunrise Knits Pvt. Ltd."
                            description="Cotton and cotton-blend jersey, interlock, and pique. OEKO-TEX certified. MOQ 200. Lead time 3–4 weeks."
                            type="Certification"
                            certification="OEKO-TEX, GOTS (in process)"
                            capacity="15,000 m/month"
                            message="#"
                            requestQuote="#"
                        ></Product>
                        <Product
                            label="Garments • Kolkata"
                            title="Dakshin Apparel Works"
                            description="Casual shirts and uniforms. Pattern making, sampling, small-batch runs. MOQ 50. Lead time 2–3 weeks."
                            type="Service"
                            certification="Sampling, Stitching, QC"
                            capacity="2,000 pcs/month"
                            message="#"
                            requestQuote="#"
                        ></Product>
                        <Product
                            label="Trims • Surat"
                            title="Aarav Trims & Accessories"
                            description="Buttons, zippers, labels, and heat‑transfer prints. MOQ 100. Lead time 7–10 days. Custom branding available."
                            type="Certification"
                            certification="ISO 9001"
                            capacity="100k units/month"
                            message="#"
                            requestQuote="#"
                        ></Product>
                    </div>
                </div>
            </Appear>
        </>
    );
}
