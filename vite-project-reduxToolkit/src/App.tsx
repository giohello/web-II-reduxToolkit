import "./App.css";
import { useSelector, useDispatch } from "react-redux";
import { toggleLoading } from "./slice/isLoadingSlice";
import { deleteUser } from "./slice/dataSlice";
import { fetchUsers } from "./slice/dataSlice";
import { useEffect } from "react";
import {
  ChakraProvider,
  defaultSystem,
  Heading,
  Button,
  Text,
  VStack,
  HStack,
  Box,
} from "@chakra-ui/react";

function App() {
  const { users, error } = useSelector((state) => state.data);
  const dispatch = useDispatch();
  const isLoading = useSelector((state) => state.isLoading);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  function falseloading() {
    if (isLoading.value === "notLoadedNotLoading") {
      setTimeout(() => {
        dispatch(toggleLoading());
      }, 5000);
    }
  }

  return (
    <ChakraProvider value={defaultSystem}>
      <Box minH="100vh" bg="gray.50" py={8}>
        <VStack align="stretch" maxW="800px" mx="auto" px={8}>
          <Heading size="lg" textAlign="center" color="gray.800">
            User dashboard
          </Heading>

          <Box textAlign="center">
            <Button
              colorScheme="blue"
              size="lg"
              bg="blue.500"
              _hover={{ bg: "blue.600" }}
              onClick={() => {
                falseloading();
                dispatch(toggleLoading());
              }}
            >
              {isLoading.value === "LoadedNotLoading"
                ? "Hide List"
                : "Show List"}
            </Button>
          </Box>

          {error && (
            <Box
              bg="red.50"
              p={4}
              borderRadius="md"
              borderWidth={1}
              borderColor="red.200"
            >
              <Text color="red.600" textAlign="center" fontSize="lg">
                Error: {error}
              </Text>
            </Box>
          )}

          {isLoading.value === "loading" && (
            <Box
              bg="blue.50"
              p={4}
              borderRadius="md"
              borderWidth={1}
              borderColor="blue.200"
            >
              <Text color="blue.600" textAlign="center" fontSize="lg">
                Loading...
              </Text>
            </Box>
          )}

          {isLoading.value === "LoadedNotLoading" && (
            <VStack align="stretch">
              {users.map((user) => (
                <Box
                  key={user.id}
                  p={4}
                  borderWidth={1}
                  borderRadius="lg"
                  borderColor="gray.200"
                  bg="white"
                  shadow="sm"
                  _hover={{ shadow: "md", borderColor: "gray.300" }}
                  transition="all 0.2s"
                >
                  <HStack justify="space-between">
                    <VStack align="start">
                      <Text fontWeight="600" color="gray.800" fontSize="lg">
                        {user.name}
                      </Text>
                      <Text color="gray.600">{user.email}</Text>
                    </VStack>
                    <Button
                      colorScheme="red"
                      size="sm"
                      variant="outline"
                      borderColor="red.300"
                      color="red.600"
                      _hover={{ bg: "red.50", borderColor: "red.400" }}
                      onClick={() => dispatch(deleteUser(user.id))}
                    >
                      Delete
                    </Button>
                  </HStack>
                </Box>
              ))}
            </VStack>
          )}
        </VStack>
      </Box>
    </ChakraProvider>
  );
}

export default App;
