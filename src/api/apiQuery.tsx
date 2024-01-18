import { ComparatorFormData } from "../components/organisms/comparatorForm";
import { executeWorkspaceScript, username } from "../utils";

// []
export const apiQueryComparator = async (data: ComparatorFormData) => {
  const {
    hotel,
    region,
    country,
    pensionType,
    checkInDate,
    checkOutDate,
    distribution,
    level,
  } = data;

  const response_result = await executeWorkspaceScript(
    "f/orbita/orbita_backendsearch",
    {
      hotel: hotel,
      region: region,
      country: country,
      check_in: checkInDate,
      check_out: checkOutDate,
      pension_type: pensionType,
      distribution: distribution,
      booking_type: level,
      user_id: username,
    }
  );

  return response_result;
};

export const apiQueryResearch = async () => {
  const response_result = await executeWorkspaceScript(
    "f/orbita/getSearchesInTimeInterval",
    {
      database: "$res:u/automacao/OrbitaDB",
      user_id: username,
    }
  );
  return response_result;
};

export const apiQueryReservationList = async () => {
  const response_result = await executeWorkspaceScript(
    "f/orbita/ReservationList",
    {
      database: "$res:u/automacao/OrbitaDB",
      user_id: username,
    }
  );
  return response_result;
};

export const apiComparatorGetResults = async (search_uuid: string) => {
  const response_result = await executeWorkspaceScript(
    "f/orbita/search_results_script",
    {
      search_uuid: search_uuid,
    }
  );
  return response_result;
};

export const apiReserveCheckOut =async (data: any) => {
  const response_result = await executeWorkspaceScript( "f/orbita/ReserveCheckOut", {data});
  return response_result
  
}