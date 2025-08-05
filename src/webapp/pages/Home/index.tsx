import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Collapse,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  TextField,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { DataGrid } from "@mui/x-data-grid";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import React, { useState } from "react";

import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Home = () => {
  const [openNewCar, setOpenNewCar] = React.useState(false);
  const [openNewLap, setOpenNewLap] = React.useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [openEdit, setOpenEdit] = useState(false);

  const openDialogNewCar = () => setOpenNewCar(true);
  const openDialogNewLap = () => setOpenNewLap(true);
  const openDialogEdit = () => setOpenEdit(true);

  const closeDialogNewCar = () => {
    setOpenNewCar(false);
    setSelectedImage(null); // limpa a imagem ao fechar o diálogo
  };

  const closeDialogNewLap = () => {
    setOpenNewLap(false);
  };

  const closeDialogEdit = () => {
    setOpenEdit(false);
  };

  // Função para lidar com o upload da imagem
  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setSelectedImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const CarAddSuccess = () => {
    toast.success("Veiculo salvo eadicionado com sucesso!", {
      position: "top-center",
      autoClose: 3500,
      closeOnClick: true,
      pauseOnHover: true,
      theme: "colored",
      toastId: "custom-toast",
    });
  };
  const CarCancel = () => {
    toast.warning("Cancelado a adição do veiculo", {
      position: "top-center",
      autoClose: 3500,
      closeOnClick: true,
      pauseOnHover: true,
      theme: "colored",
      toastId: "custom-toast",
    });
  };
  const lapSuccess = () => {
    toast.success("Volta salva e adicionada com sucesso!", {
      position: "top-center",
      autoClose: 3500,
      closeOnClick: true,
      pauseOnHover: true,
      theme: "colored",
      toastId: "custom-toast",
    });
  };
  const lapCancel = () => {
    toast.warning("Cancelado a adição da volta", {
      position: "top-center",
      autoClose: 3500,
      closeOnClick: true,
      pauseOnHover: true,
      theme: "colored",
      toastId: "custom-toast",
    });
  };
  const editSuccess = () => {
    toast.success("Edição concluida e salva com sucesso!", {
      position: "top-center",
      autoClose: 3500,
      closeOnClick: true,
      pauseOnHover: true,
      theme: "colored",
      toastId: "custom-toast",
    });
  };
  const editCancel = () => {
    toast.warning("Edição cancelada ", {
      position: "top-center",
      autoClose: 3500,
      closeOnClick: true,
      pauseOnHover: true,
      theme: "colored",
      toastId: "custom-toast",
    });
  };

  // cards cars
  const ExpandableCard = ({ item }) => {
    const [expanded, setExpanded] = useState(false);

    return (
      <Card
        sx={{ cursor: "pointer", minHeight: 100 }}
        onClick={() => setExpanded((prev) => !prev)}
      >
        <CardContent>
          <Typography variant="h6">Item {item}</Typography>
          <Collapse in={expanded}>
            <Box mt={1}>
              <Typography variant="body2" color="text.secondary">
                Informações adicionais sobre o item {item}.
              </Typography>
              <Button onClick={openDialogEdit}>editar </Button>
            </Box>
          </Collapse>
        </CardContent>
      </Card>
    );
  };

  const data = [
    { tempo: 10, label: "10s" },
    { tempo: 8, label: "8s" },
    { tempo: 6, label: "6s" },
    { tempo: 4, label: "4s" },
    { tempo: 2, label: "2s" },
  ];
  // home
  return (
    <>
      <Box
        sx={{
          width: "100%",
          margin: "0 auto",
          px: { xs: 2, md: 4, lg: 6 },
          py: 2,
        }}
      >
        <h1 className="text-[#1976D2] font-bold ml-4">Resumo do Corrida</h1>
        <br />
        <p className="ml-8 text-[#1976D2]">Melhores voltas </p>

        {/* Gráfico  */}
        <Box
          sx={{
            border: "2px solid #222", // Borda escura
            borderRadius: "8px", // Bordas arredondadas
            padding: 2, // Espaçamento interno
            backgroundColor: "#fff", // Fundo claro
          }}
        >
          {/* preciso do grafico abaixo */}
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              layout="vertical" // ← ESSENCIAL PARA BARRAS LATERAIS
              data={data}
              margin={{ top: 20, right: 30, left: 100, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" />
              <Tooltip />
              <Bar dataKey="voltas" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </Box>

        {/* Tabela */}
        <Accordion
          defaultExpanded={false}
          sx={{
            border: "2px solid #333",
            marginTop: 5, // Adiciona uma margem superior para espaçamento
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography className="text-[#1976D2]">
              Todas as corridas
            </Typography>
          </AccordionSummary>

          <AccordionDetails>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                width: "100%",
                padding: 2,
              }}
            >
              <Box
                sx={{
                  width: "100%",
                  maxWidth: { xs: "100%", md: "80%", lg: "60%" },
                }}
              >
                <DataGrid
                  columns={[]}
                  rows={[]}
                  initialState={{
                    pagination: {
                      paginationModel: { pageSize: 10, page: 0 },
                    },
                  }}
                  pageSizeOptions={[5, 10, 20, 50, 100]}
                  sx={{ border: "2px solid #333" }}
                />
              </Box>
            </Box>
            <Box className="flex justify-end  mt-16">
              <Button variant="outlined" onClick={openDialogNewLap}>
                <AddIcon />
                Adicionar Volta
              </Button>
            </Box>
          </AccordionDetails>
        </Accordion>

        {/* Botão e cards */}
        <Box className="flex justify-end mt-11">
          <Button variant="outlined" onClick={openDialogNewCar}>
            <AddIcon />
            Novo Carro
          </Button>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(1, 1fr)", // 1 coluna no mobile
              sm: "repeat(2, 1fr)", // 2 colunas em tablets pequenos
              md: "repeat(3, 1fr)", // 3 colunas em tablets maiores
              lg: "repeat(4, 1fr)", // 4 colunas em desktops
            },
            gap: 2,
            mt: 4,
          }}
        >
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <ExpandableCard key={item} item={item} />
          ))}
        </Box>
      </Box>

      {/* Dialog para Nova Volta */}
      <Dialog
        open={openNewLap}
        onClose={closeDialogNewLap}
        maxWidth="lg"
        fullWidth
      >
        <DialogTitle>Adicionar Nova Volta</DialogTitle>
        <DialogContent>
          <Box
            sx={{
              flexDirection: { xs: "row", sm: "row", md: "row" },
              alignItems: "center",
              width: "100%",
              display: "flex",
              gap: 5,
              mt: 2,
              flexWrap: "wrap",
            }}
          >
            <TextField
              value={""}
              sx={{ width: "33%" }}
              label="Número da volta"
            ></TextField>
            <TextField
              value={""}
              sx={{ width: "33%" }}
              label="Tempo"
            ></TextField>
            <TextField value={""} sx={{ width: "33%" }} label="Carro" select>
              <MenuItem value="">{}algo</MenuItem>
            </TextField>
          </Box>
        </DialogContent>

        <DialogActions>
          <Button
            variant="outlined"
            onClick={() => {
              closeDialogNewLap();
              lapCancel();
            }}
          >
            Cancelar
          </Button>
          <Button
            variant="contained"
            onClick={() => {
              closeDialogNewLap();
              lapSuccess();
            }}
          >
            Confirmar
          </Button>
        </DialogActions>
      </Dialog>

      {/* Dialog para Novo Carro */}
      <Dialog
        open={openNewCar}
        onClose={closeDialogNewCar}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>Adicionar Carro</DialogTitle>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: 2,
            padding: 3,
            alignItems: "center",
          }}
        >
          {/* Foto */}
          <Box>
            {selectedImage ? (
              <Avatar
                src={selectedImage}
                alt="Foto da Capa"
                variant="rounded"
                sx={{ width: { xs: 250, sm: 300, md: 350 }, height: "auto" }}
              />
            ) : (
              <Box
                sx={{
                  width: 350,
                  height: 350,
                  backgroundColor: "#CDC9C9",
                  borderRadius: 2,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "black",
                  fontSize: 14,
                  gap: 1,
                }}
              >
                <CameraAltIcon />
                Foto da Capa
              </Box>
            )}
          </Box>

          {/* Modelo Input */}
          <Box
            sx={{
              flexGrow: 1,
              display: "flex",
              flexDirection: "column",
              gap: 2,
              alignItems: "center",
              width: "100%",
            }}
          >
            <TextField label="Modelo" fullWidth sx={{ maxWidth: 400 }} />

            <Button
              variant="text"
              component="label"
              sx={{
                mt: 1,
                width: "100%",
                maxWidth: 250,
                gap: 2,
                fontSize: "1rem",
              }}
            >
              <AddPhotoAlternateIcon />
              Fazer Upload
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={handleImageChange}
              />
            </Button>
          </Box>
        </Box>

        {/* BOTAO CRIAR CARRO*/}
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 2,
            padding: 2,
            pt: 0,
          }}
        >
          <Button
            onClick={() => {
              closeDialogNewCar();
              CarCancel();
            }}
            variant="outlined"
          >
            Cancelar
          </Button>
          <Button
            variant="contained"
            onClick={() => {
              //salvar faltando
              closeDialogNewCar();
              CarAddSuccess();
            }}
          >
            Salvar
          </Button>
        </Box>
      </Dialog>

      {/* dialog edit */}
      <Dialog open={openEdit} onClose={closeDialogEdit} maxWidth="md" fullWidth>
        <DialogTitle>Adicionar Carro</DialogTitle>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: 2,
            padding: 3,
            alignItems: "center",
          }}
        >
          {/* Foto */}
          <Box>
            {selectedImage ? (
              <Avatar
                src={selectedImage}
                alt="Foto da Capa"
                variant="rounded"
                sx={{ width: { xs: 250, sm: 300, md: 350 }, height: "auto" }}
              />
            ) : (
              <Box
                sx={{
                  width: 350,
                  height: 350,
                  backgroundColor: "#CDC9C9",
                  borderRadius: 2,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "black",
                  fontSize: 14,
                  gap: 1,
                }}
              >
                <CameraAltIcon />
                Foto da Capa
              </Box>
            )}
          </Box>

          {/* Modelo Input */}
          <Box
            sx={{
              flexGrow: 1,
              display: "flex",
              flexDirection: "column",
              gap: 2,
              alignItems: "center",
              width: "100%",
            }}
          >
            <TextField label="Modelo" fullWidth sx={{ maxWidth: 400 }} />

            <Button
              variant="text"
              component="label"
              sx={{
                mt: 1,
                width: "100%",
                maxWidth: 250,
                gap: 2,
                fontSize: "1rem",
              }}
            >
              <AddPhotoAlternateIcon />
              Fazer Upload
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={handleImageChange}
              />
            </Button>
          </Box>
        </Box>

        {/* BOTAO CRIAR CARRO*/}
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 2,
            padding: 2,
            pt: 0,
          }}
        >
          <Button
            onClick={() => {
              closeDialogEdit();
              editCancel();
            }}
            variant="outlined"
          >
            Cancelar
          </Button>
          <Button
            variant="contained"
            onClick={() => {
              //salvar faltando
              closeDialogEdit();
              editSuccess();
            }}
          >
            Salvar
          </Button>
        </Box>
      </Dialog>
    </>
  );
};

export default Home;
