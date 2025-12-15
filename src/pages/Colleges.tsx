import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, GraduationCap, MapPin, Phone, Globe, IndianRupee, Star } from "lucide-react";
import CollegeMap from "@/components/CollegeMap";

const Colleges = () => {
  const navigate = useNavigate();
  const [colleges, setColleges] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterState, setFilterState] = useState("all");
  const [activeTab, setActiveTab] = useState("list");

  useEffect(() => {
    fetchColleges();
  }, []);

  const fetchColleges = async () => {
    try {
      const { data, error } = await supabase
        .from("colleges")
        .select("*")
        .order("rating", { ascending: false, nullsFirst: false })
        .limit(100);

      if (error) throw error;
      setColleges(data || []);
      console.log(`Loaded ${data?.length || 0} colleges`);
    } catch (error) {
      console.error("Error fetching colleges:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredColleges = colleges.filter((college) => {
    const matchesSearch =
      college.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      college.district?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || college.type === filterType;
    const matchesState = filterState === "all" || college.state === filterState;
    return matchesSearch && matchesType && matchesState;
  });

  const uniqueStates = Array.from(new Set(colleges.map((c) => c.state).filter(Boolean)));

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b bg-card shadow-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-hero rounded-lg p-2">
              <GraduationCap className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">College Finder</span>
          </div>
          <Button variant="outline" size="sm" onClick={() => navigate("/dashboard")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Dashboard
          </Button>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Find Your Perfect College</h1>
            <p className="text-muted-foreground">
              Discover government and private colleges across India ({filteredColleges.length} colleges found)
            </p>
          </div>
          <Button variant="outline" onClick={fetchColleges}>
            Refresh
          </Button>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Filter Colleges</CardTitle>
            <CardDescription>Refine your search</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <Input
                  placeholder="Search by name or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div>
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger>
                    <SelectValue placeholder="College Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="govt">Government</SelectItem>
                    <SelectItem value="govt_aided">Government Aided</SelectItem>
                    <SelectItem value="private">Private</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Select value={filterState} onValueChange={setFilterState}>
                  <SelectTrigger>
                    <SelectValue placeholder="State" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All States</SelectItem>
                    {uniqueStates.map((state) => (
                      <SelectItem key={state} value={state}>
                        {state}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="list" className="w-full" value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full max-w-md grid-cols-2 mb-6">
            <TabsTrigger value="list">List View</TabsTrigger>
            <TabsTrigger value="map">Map View</TabsTrigger>
          </TabsList>
          
          <TabsContent value="list">
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                <p className="mt-4 text-muted-foreground">Loading colleges...</p>
              </div>
            ) : filteredColleges.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <p className="text-muted-foreground">
                    No colleges found. Try adjusting your filters.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredColleges.map((college) => (
                  <Card key={college.id} className="shadow-card hover:shadow-hover transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-2">
                        <Badge
                          variant={college.type === "govt" ? "default" : "secondary"}
                          className={
                            college.type === "govt"
                              ? "bg-success text-success-foreground"
                              : ""
                          }
                        >
                          {college.type === "govt"
                            ? "Government"
                            : college.type === "govt_aided"
                            ? "Govt Aided"
                            : "Private"}
                        </Badge>
                        {college.rating && (
                          <div className="flex items-center gap-1 text-sm">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-medium">{college.rating}</span>
                          </div>
                        )}
                      </div>
                      <CardTitle className="text-lg">{college.name}</CardTitle>
                      {college.district && (
                        <CardDescription className="flex items-center gap-1 mt-2">
                          <MapPin className="h-3 w-3" />
                          {college.district}, {college.state}
                        </CardDescription>
                      )}
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {college.min_fees && college.max_fees && (
                        <div className="flex items-center gap-2 text-sm">
                          <IndianRupee className="h-4 w-4 text-muted-foreground" />
                          <span>
                            ₹{college.min_fees.toLocaleString()} - ₹
                            {college.max_fees.toLocaleString()} /year
                          </span>
                        </div>
                      )}
                      {college.contact_phone && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Phone className="h-4 w-4" />
                          <span>{college.contact_phone}</span>
                        </div>
                      )}
                      {college.website && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full"
                          onClick={() => window.open(college.website, "_blank")}
                        >
                          <Globe className="h-4 w-4 mr-2" />
                          Visit Website
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="map">
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                <p className="mt-4 text-muted-foreground">Loading colleges...</p>
              </div>
            ) : activeTab === "map" ? (
              <CollegeMap key="college-map" colleges={filteredColleges} />
            ) : null}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Colleges;